class Node<T> {
    constructor(
        public value: T, // VALOR DE CADA ELEMENTO DA LISTA
        public next: Node<T> | null = null // PONTEIRO PARA O PRÓXIMO DA LISTA
    ){}
}

export class LinkedList<T> {
    private head: Node<T> | null = null; // PONTEIRO PARA O PRIMEIRO VALOR DA LISTA

    isEmpty(): boolean {
        if(this.head) return false;
        return true;
    }

    append(value: T): void {
        const newNode = new Node(value); // CRIA UM NOVO NÓ

        if(!this.head){ // SE A LISTA ESTIVER VAZIA, CRIA O PRIMEIRO NÓ
            this.head = newNode;
            return;
        }

        let current = this.head;
        while(current.next){    // PERCORRE A LISTA ATÉ O ÚLTIMO NÓ
            current = current.next;
        }

        current.next = newNode; // ADICIONA O NOVO NÓ AO FINAL DA LISTA
    }

    prepend(value: T): void {
        const newNode = new Node(value, this.head); // CRIA UM NOVO NÓ APONTANDO PARA O PRIMEIRO NÓ ATUAL
        this.head = newNode; // PRIMEIRO NÓ ATUAL TORNA-SE O SEGUNDO NÓ E O NOVO TORNA-SE O PRIMEIRO NÓ
    }

    removeFirst(): void {
        if(!this.head) return;
        this.head = this.head.next; // O SEGUNDO NÓ TORNA-SE O PRIMEIRO NÓ
    }

    size(): number {
        let count = 0;
        let current = this.head;

        while(current){ // PERCORRE A LISTA E CONTA O NÚMERO DE NÓS ATÉ O ULTIMO
            count++;
            current = current.next;
        }

        return count;
    }

    find(value: T): boolean {
        let current = this.head;    // PEGA O PRIMEIRO NÓ

        while(current){ // PERCORRE A LISTA E COMPARA OS VALORES
            if(current.value === value)
                return true;

            current = current.next; // PASSA PARA O PROXIMO NÓ
        }

        return false; // RETORNA SE NÃO ENCONTRAR
    }

    remove(value: T): void {
        if(!this.head) return;

        if(this.head.value === value){  // SE O VALOR FOR IGUAL AO HEAD, REMOVE O PRIMEIRO NÓ
            this.removeFirst();
            return;
        }

        let current: Node<T> | null = this.head;    // SALVA O NÓ ATUAL
        let previous: Node<T> | null = null;    // SALVA O NÓ ANTERIOR

        while(current && current.value !== value){
            previous = current; // ANTERIOR RECEBE O ATUAL
            current = current.next; // ATUAL RECEBE O PRÓXIMO NÓ
        }

        if(current && previous){    
            previous.next = current.next;   // SUBSTITUI O PONTEIRO DO ANTERIOR PARA O PRÓXIMO DO NÓ REMOVIDO
        }

        return;
    }
}   