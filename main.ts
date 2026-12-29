import F from'fs';F.writeFileSync('/output/'+F.readdirSync('/input')[0].replace(/..$/,'out'),
F.readFileSync('/input/'+F.readdirSync('/input')[0],'utf8').replace(/([^\n])([^\n])/gu,'$2$1'))