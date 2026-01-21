import {Component,useState,onMounted,useRef} from "@odoo/owl";
import {TodoItem} from "../todoItem/todo_item"
import {useAutofocus} from "../utils";

export class TodoList extends Component{
    static template = "awesome_owl.todolist";

    static components = {TodoItem};



    setup() {
        this.nextId =0;
        this.todos = useState([]);
        useAutofocus('focusInput')

    }

    addTodo(ev){

        if(ev.keyCode === 13 && ev.target.value != ""){
            this.todos.push(
                {
                    id: this.nextId++,
                    description: ev.target.value,
                    isCompleted: false,

                }
            );
            ev.target.value = "";
        }

    }
    toggleTodo(todoId) {
        const todo = this.todos.find((todo) => todo.id === todoId);

        if (todo) {
            todo.isCompleted = !todo.isCompleted;
        }
    }

    removeFromList(todoId){
        const todo = this.todos.find((todo) => todo.id === todoId);
        if(todo){
            this.todos.pop(todo)
        }
    }

}