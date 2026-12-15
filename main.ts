i=process.env.MAKEFUN_INPUT_DIR||"/input",
o=process.env.MAKEFUN_OUTPUT_DIR||"/output",
n='/'+require('fs').readdirSync(i),require('fs').writeFileSync(o+n.replace('in','out'),require('fs').readFileSync(i+n,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,i=>i.length+i[0]))