/** @odoo-module **/

import {Component,useState,useExternalListener} from "@odoo/owl";
import {registry} from "@web/core/registry"
import { useService } from "@web/core/utils/hooks";
import {useClicker} from "../clicker_hook";
import {ClickerValue} from "../human_number/human_number.js";
import { Dropdown } from "@web/core/dropdown/dropdown";
import { DropdownItem } from "@web/core/dropdown/dropdown_item";


export class ClickerSystrayItem extends Component{
    static template = "awesome_clicker.clicker_systray_Item";
    static components = {ClickerValue,Dropdown,DropdownItem};

    setup(){
        this.clicker = useClicker();
        this.action = useService("action");
    }

    openClientAction(ev) {
    this.action.doAction({
        type: "ir.actions.client",
        tag: "awesome_clicker.client_action",
        target: "new",
        name: "Clicker"
    });
    }



}


registry.category("systray").add("awesome_clicker.clicker_systary",{Component:ClickerSystrayItem},{sequence:1000});
