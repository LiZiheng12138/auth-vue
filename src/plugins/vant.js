import { Button, Field, CellGroup, Notify, Toast, Loading, Checkbox, PasswordInput, NumberKeyboard, Popup,
   ShareSheet, PullRefresh, ContactList, ContactCard,Divider, List,Progress } from "vant";

const components = [Button, Field, CellGroup, Notify, Toast, Loading, Checkbox, PasswordInput, NumberKeyboard,
  ContactList, Popup, ShareSheet, PullRefresh, ContactList, ContactCard, Divider, List,Progress];

export default (app) => {
  components.forEach((component) => {
    app.use(component);
  });
};
