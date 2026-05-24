// to provide Test Data and Object/Elements related to whole application  -->> Step 01
import { Page } from "@playwright/test";
export class Global {
    constructor(public page : Page){
        this.page=page;
    }

    //Test Data
    public url :string = "https://ctcorphyd.com/SureshIT/login.php";
    public username :string = "sureshit";
    public password :string = "sureshit";

    public empFirstName : string = "Suraj";
    public empLastName : string = "Kadam";
    public empMiddleName: string = "D";

    //objects / Elements
    public textbox_loginName   = "//input[@name='txtUserName']";
    public textbox_password = "//input[@name='txtPassword']";
    public button_login = "//input[@value='Login']";
    public link_logout = "//a[text()='Logout']";

    public button_Add = "//input[@value='Add']";
    public textbox_empLastName = "//input[@name='txtEmpLastName']";
    public textbox_empFirstName = "//input[@name='txtEmpFirstName']";
    public textbox_empMiddleName = "//input[@name='txtEmpMiddleName']";
    public button_Save = "//input[@value='Save']";

}