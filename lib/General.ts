//required connectivity for Global.ts   -- >> Step 02
//inheritance required -->> Extends

import {Global} from './Global';
export class General extends Global{
    //Open application
    async OpenApplication(){
        await this.page.goto(this.url);
        await this.page.waitForTimeout(2000);
        console.log("application launched")
    }

    //Login to application
    async login(){
        await this.page.locator(this.textbox_loginName).fill(this.username);
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.locator(this.button_login).click();
        console.log("login completed")
        await this.page.waitForTimeout(3000);
    }

    //logout
    async Logout (){
        await this.page.locator(this.link_logout).click();
        console.log("logout completed");
        await this.page.waitForTimeout(3000);
    }

    //Add New Employee
    async AddNewEmployee(){
        const frame = this.page.frameLocator("//iframe[@id='rightMenu']");
        await frame.locator(this.button_Add).click();
        await this.page.waitForTimeout(3000);
        await frame.locator(this.textbox_empLastName).fill(this.empLastName);
        await frame.locator(this.textbox_empFirstName).fill(this.empFirstName);
        await frame.locator(this.textbox_empMiddleName).fill(this.empMiddleName);
        await this.page.waitForTimeout(3000);
        await frame.locator(this.button_Save).click();
        console.log("New Employee Added");
        await this.page.waitForTimeout(2000);

    }

}
