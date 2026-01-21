/** @odoo-module **/

import {Component,useState,useExternalListener} from "@odoo/owl";
import {registry} from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import {useClicker} from "../clicker_hook";
import {ClickerValue} from "../human_number/human_number.js";
import { Notebook } from "@web/core/notebook/notebook";

export class ClientAction extends Component{
    static template = "awesome_clicker.client_action_view";
    static components = {ClickerValue,Notebook};

    setup(){
        this.clickerService = useClicker();
    }

}


registry.category("actions").add("awesome_clicker.client_action",ClientAction);
