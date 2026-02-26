import {Page,Locator} from "@playwright/test";

export class InterestCalculatorPage{
    readonly page: Page;
    constructor(page: Page){
        this.page = page;
    }

    get principalInput():Locator{
        return this.page.locator("#customRange1");
    }

    get rateButton():Locator{
        return this.page.locator("#dropdownMenuButton");
    }


     durationTab(  type:String):Locator {
        return this.page.locator(`a[data-value="${type}"]`);
    }

    get consentCheckbox():Locator{
        return this.page.locator(`#gridCheck1`)
    }

    get CalculatEbutton() : Locator {
        return this.page.locator(`button[onclick="calculateInterest()"]`)
    }
    async calculateInterest(principal:number,rate:string,duration:'Weekly'| 'Monthly'| 'Yearly'){
        await this.principalInput.fill(principal.toString());
        await this.rateButton.click();
        await this.page.locator(`input[type='checkbox'][value='${rate}']`).click();
        await this.durationTab(duration).click();
        await this.consentCheckbox.check();
        await this.CalculatEbutton.click();
    }

}