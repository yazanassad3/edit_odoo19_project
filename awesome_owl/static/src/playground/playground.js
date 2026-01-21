/** @odoo-module **/

import { Component, useState } from "@odoo/owl";
import {Counter} from "../counter/counter"
import {Card} from "../card/card"
import {TodoList} from "../todoList/todo_list"

export class Playground extends Component {
    static template = "awesome_owl.playground.counter";

    static components = { Counter,Card,TodoList};

    setup(){
        this.str1 = "some content";
        this.str2 = "some content";
        this.sum = useState({ value:0 });

    }

    incrementSum() {
        this.sum.value++;
        }

}
