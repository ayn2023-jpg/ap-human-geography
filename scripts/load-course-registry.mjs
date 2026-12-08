import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
export function loadCourseRegistry(){
 const imports={};
 const source=fs.readFileSync('lib/courses.ts','utf8').replace(/import (\w+) from '([^']+\.json)';/g,(_,name,file)=>{
  imports[name]=JSON.parse(fs.readFileSync(path.resolve('lib',file),'utf8'));return `const ${name}=globalThis.imports.${name};`;
 });
 const exports={};vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports,imports,crypto:globalThis.crypto});return exports;
}
