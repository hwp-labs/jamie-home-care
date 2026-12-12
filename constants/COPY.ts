import { APP } from "./APP";

export const COPY = {
  appNameBold: `<b>${APP.name}</b>`,
  mailto: `<a href="mailto:${APP.emailInfo}">${APP.emailInfo}</a>`,
  tel: `<a href="${APP.telHref}">${APP.tel}</a>`,
  address: `<address>${APP.address}</address>`,
} as const;
