import { blob } from 'hub:blob'

export default eventHandler(async (event) => {
  const asset=await blob.handleUpload(event, {
    formKey: 'files',
    multiple: true,
    ensure: {
      maxSize: "1024KB",
      types: ['application/pdf', 'text/plain', "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
    },
    put: {
      addRandomSuffix: true,
      prefix: 'file',
      access:'private'
       
    },
    
  })
  console.log("assets",asset)
  return asset
})
