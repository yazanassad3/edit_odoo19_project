import {Component} from "@odoo/owl";

export class ItemDashboard extends Component {
    static template="awesome_dashboard.ItemDashboard"
    static props = {
        size : {
            type : Number,
            optional: true,
            default: 1,
        },

    }





}