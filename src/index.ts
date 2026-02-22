import { Stack } from "./TDAs/stack.js";

const stack = new Stack<number>();

console.log('   INSERINDO ELEMENTOS!');
stack.push(1);
stack.push(2);
stack.push(3);

console.log('   VERIFICANDO TOPO:');
console.log(stack.peek());

console.log('   REMOVENDO O ULTIMO:');
console.log(stack.pop());

console.log('   VERIFICANDO TAMANHO::')
console.log(stack.size());

console.log('   VERIFICANDO TOPO NOVAMENTE:');
console.log(stack.peek());