import {search, preview} from './catalog.mjs'

export async function connect({api, show, review, signal}) {
  if (!api?.registerTool || signal.aborted) return 'UI only'
  await api.registerTool({
    name: 'find_keyboards',
    description: 'List in-stock keyboards at or below a US dollar limit by switch type.',
    inputSchema: {
      type:'object', additionalProperties:false, required:['switchType','maxUsd'],
      properties:{
        switchType:{type:'string', enum:['all','silent','tactile']},
        maxUsd:{type:'integer', minimum:0, maximum:999}
      }
    },
    execute(input) {
      const result = search(input)
      show(result, input)
      return result
    }
  }, {signal})
  if (signal.aborted) return 'UI only'
  await api.registerTool({
    name:'preview_cart_item',
    description:'Show one available keyboard for review. The customer decides whether to add it. No purchase.',
    inputSchema:{
      type:'object', additionalProperties:false, required:['id'],
      properties:{id:{type:'string',description:'Keyboard id from find_keyboards'}}
    },
    execute(input) {
      const result = preview(input)
      review(result)
      return result
    }
  }, {signal})
  return 'Two tools registered'
}
