import { registry } from "@web/core/registry";
import {reactive} from "@odoo/owl";
import { rpc } from "@web/core/network/rpc"

const statisticsService = {

    start() {
        const statistics = reactive({isReady : false})


        async function DataLoad(){
             const updates = await rpc("/awesome_dashboard/statistics");
             Object.assign(statistics,updates,{isReady:true});
        }


        DataLoad();
        setInterval(DataLoad,10*1000);


        return statistics;

    },
};

registry.category("services").add("awesome_dashboard.statistics", statisticsService);