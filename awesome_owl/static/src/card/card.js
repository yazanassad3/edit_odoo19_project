import { Component,useState } from "@odoo/owl";
import {Counter} from "../counter/counter"


export class Card extends Component {
    static template = "awesome_owl.card";
    static props = {
            title: String,
            slots: {
                type: Object,
                shape:{
                    default:true,
                }
            }
        };
    setup(){
        this.state=useState({ isOpen : true});
    }

    static components = { Counter};

    toggleContent(){
      this.state.isOpen = !this.state.isOpen;
    }
}