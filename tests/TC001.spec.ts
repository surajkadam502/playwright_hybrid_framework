//Now we have to call methods here which we have created under General file  -->> Step 03

import {test} from '@playwright/test';
import { General } from '../lib/General'; //already connected with Global file with extends (inheritance)

test ('TC001_Login_logout',async({page})=>{
    let obj = new General(page);   //Created object for General bcoz all methods stored there
    await obj.OpenApplication();
    await obj.login();
    await obj.Logout();
})
