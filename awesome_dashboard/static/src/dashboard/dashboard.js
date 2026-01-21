/** @odoo-module **/

import { Component , useState} from "@odoo/owl";
import { registry } from "@web/core/registry";
import { Layout } from "@web/search/layout";
import { useService } from "@web/core/utils/hooks";
import {ItemDashboard} from "../dashboard_item/item_dashboard";
import {PieChart} from "../pie_chart/pie_chart";
import {items} from  "../dashboard_item/dashboard_items"
import {browser} from "@web/core/browser/browser";
import {Dialog} from "@web/core/dialog/dialog";
import { CheckBox } from "@web/core/checkbox/checkbox";


class AwesomeDashboard extends Component {
    static components = { Layout , ItemDashboard,PieChart};
    static template = "awesome_dashboard.AwesomeDashboard";
    setup(){
        this.action = useService("action");
        this.dialog= useService("dialog");
        this.statistics = useState(useService("awesome_dashboard.statistics"));
        this.items = registry.category("awesome_dashboard").getAll();
        this.display = {
            controlPanel: {},
        };
        this.state = useState({
            disabledItems: browser.localStorage.getItem("disabledDashboardItems")?.split(',') || []
        });
    }

    openCustomer() {
        this.action.doAction("base.action_partner_form");
    }

    openLead(){
        this.action.doAction({
            type: 'ir.actions.act_window',
            name: 'All leads',
            res_model: 'crm.lead',
            views: [
                [false, 'list'],
                [false, 'form'],
            ],
        })
    }

    openConfiguration() {
        this.dialog.add(ConfigurationDialog, {
            items: this.items,
            disabledItems: this.state.disabledItems,
            onUpdateConfiguration: this.updateConfiguration.bind(this),
    })
    }
    updateConfiguration(newDisabledItems){
        this.state.disabledItems =newDisabledItems;
    }


}



class ConfigurationDialog extends Dialog{
    static template = "awesome_dashboard.ConfigurationDialog";
    static components = { Dialog, CheckBox };
    static props = ["close", "items", "disabledItems", "onUpdateConfiguration"];

    setup(){
    this.items = useState(this.props.items.map((item) => {
        return {
            ...item,
            enabled: !this.props.disabledItems.includes(item.id)
        }
    }
    ));

    }

    done(){
        this.props.close();
    }

    onChange(checked,itemChecked){
        itemChecked.enabled = checked;

        const newDisabledItems = Object.values(this.items).filter((item) => !item.enabled ).map((item) => item.id);

        browser.localStorage.setItem(
            "disabledDashboardItems",
            newDisabledItems,
        );
        this.props.onUpdateConfiguration(newDisabledItems);
    }

}

registry.category("lazy_components").add("AwesomeDashboard", AwesomeDashboard);
registry.category("actions").add("awesome_dashboard.dashboard_item", AwesomeDashboard);