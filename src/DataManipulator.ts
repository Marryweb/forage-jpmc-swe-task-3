import { ServerRespond } from './DataStreamer';

export interface Row {
  stock: string;
  top_ask_price: number;
  timestamp: Date;
  price_abc: number;
  price_def: number;
  ratio: number;
  upper_bound: number;
  lower_bound: number;
  trigger_alert: number;
}


export class DataManipulator {
  static generateRow(serverResponds: ServerRespond[]) {
    return serverResponds.map((el: any) => {
      return {
        stock: el.stock,
        top_ask_price: (el.top_ask && el.top_ask.price) || 0,
        timestamp: el.timestamp,
        price_abc:
          ((el.top_ask && el.top_ask.price) || 0) === 0 ? 0 : el.top_ask.price,
        price_def:
          ((el.top_bid && el.top_bid.price) || 0) === 0 ? 0 : el.top_bid.price,
        ratio:
          ((el.top_ask && el.top_ask.price) || 0) === 0
            ? 0
            : ((el.top_bid && el.top_bid.price) || 0) /
              ((el.top_ask && el.top_ask.price) || 1),
        upper_bound: el.upper_bound,
        lower_bound: el.lower_bound,
        trigger_alert: el.trigger_alert,
      };
    })
  }
}
