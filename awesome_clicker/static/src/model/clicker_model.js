/* @odoo-module */

import { Reactive } from "@web/core/utils/reactive";
import { EventBus } from "@odoo/owl";
import { rewards }  from "../click_rewards.js"
import { choose} from "../utlis.js"
import { CURRENT_VERSION } from "../clicker_migration";

export class ClickerModel extends Reactive {


      constructor(){
        super(...arguments);
       this.version = CURRENT_VERSION;
       this.clicks = 500000;
       this.level = 0;
       this.bus = new EventBus();
       this.bots = {
            clickbot: {
                price: 1000,
                level: 1,
                increment: 10,
                purchased: 0,
            },
            bigbot: {
                price: 5000,
                level: 2,
                increment: 100,
                purchased: 0,
            }
        }
        this.trees = {
            cherry: {
                price: 1000000,
                purchased: 0,
                fruits: 0,
            },
            pear: {
                price: 1000000,
                fruits: 0,
                purchased: 0,
            },
            peach: {
                price: 1500000,
                fruits: 0,
                purchased: 0,
            }
        }
        this.multiplier = 1;

        setInterval(() => {
            for(const bot in this.bots){
                this.clicks += this.bots[bot].increment * this.bots[bot].purchased * this.multiplier ;
            }
        }, 3000);

        setInterval(() => {
            for(const tree in this.trees){
                this.trees[tree].fruits += 1 * this.trees[tree].purchased ;
            }
        }, 3000);
        document.addEventListener("click", () => this.increment(1), true);


      }


      getReward() {
    const availableReward = [];

            for (const reward of rewards) {
                if (reward.minLevel <= this.level && reward.maxLevel >= this.level) {
                    availableReward.push(reward);
                }
            }

            if (!availableReward.length) {
                console.warn("No available rewards for level", this.level);
                return null;
            }
            console.log("ALL rewards:", rewards);
            console.log("AVAILABLE:", availableReward);
            const reward = choose(availableReward);
            this.bus.trigger("REWARD", reward);
            return reward;
        }

      increment(inc) {
            this.clicks += inc;
            if(this.milestones[this.level] && this.clicks >= this.milestones[this.level].clicks){
                this.bus.trigger("MILESTONE", this.milestones[this.level]);
                this.level += 1;
            }
      }

      buyMultiplier(){
        if(this.clicks < 50000)
            return false;

        this.multiplier++;
        this.clicks -= 50000;

      }

     get milestones() {
        return [
            { clicks: 1000, unlock: "clickBot" },
            { clicks: 5000, unlock: "bigBot" },
            { clicks: 100000, unlock: "power multiplier" },
        ];
        }


     buyBot(name) {

        if (!Object.keys(this.bots).includes(name)) {
            throw new Error(`Invalid bot name ${name}`);
        }
        if (this.clicks < this.bots[name].price) {
            return false;
        }

        this.clicks -= this.bots[name].price;
        this.bots[name].purchased += 1;
    }

    buyTree(name){
        if (!Object.keys(this.trees).includes(name)) {
            throw new Error(`Invalid bot name ${name}`);
        }
        if (this.clicks < this.trees[name].price) {
            return false;
        }

        this.clicks -= this.trees[name].price;
        this.trees[name].purchased += 1;

    }

    toJSON() {
        const json = Object.assign({}, this);
        delete json["bus"];
        return json;

    }

    static fromJSON(json) {
        const clicker = new ClickerModel();
        const clickerInstance = Object.assign(clicker, json);
        return clickerInstance;

    }

}