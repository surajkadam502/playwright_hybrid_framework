import {test} from '@playwright/test';
import {General} from '../lib/General';

test('TC002 : Add New Employee', async({page})=>{
    let obj = new General(page);
    await obj.OpenApplication();
    await obj.login();
    await obj.AddNewEmployee();
    await obj.Logout();
})
