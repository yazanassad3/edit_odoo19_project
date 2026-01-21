/** @odoo-module **/

import {Component} from "@odoo/owl";
import {useClicker} from "../clicker_hook";
import { humanNumber } from "@web/core/utils/numbers";

export class ClickerValue extends Component{
    static template = "awesome_clicker.human_number";
    setup(){
        this.clickerService = useClicker();
    }


    get humanizedClicks(){
        return humanNumber(this.clickerService.clicks,{
        decimals: 1,

        });
    }


}


