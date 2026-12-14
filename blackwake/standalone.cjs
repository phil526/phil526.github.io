const fs=require('node:fs')
const read=file=>fs.readFileSync(file,'utf8')
const script=read('bundle.js').replace('sky.jpg','data:image/jpeg;base64,'+fs.readFileSync('sky.jpg').toString('base64')).replace(/<\/script/gi,'<\\/script')
fs.writeFileSync('Blackwake.html',read('index.html').replace('<script src="bundle.js"></script>',()=>'<script>'+script+'</script>\n<!--'+read('THREE-LICENSE')+'-->'))
