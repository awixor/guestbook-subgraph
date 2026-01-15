import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
import { NewMessage } from "../generated/Guestbook/Guestbook"

export function createNewMessageEvent(
  sender: Address,
  message: string,
  timestamp: BigInt
): NewMessage {
  let newMessageEvent = changetype<NewMessage>(newMockEvent())

  newMessageEvent.parameters = new Array()

  newMessageEvent.parameters.push(
    new ethereum.EventParam("sender", ethereum.Value.fromAddress(sender))
  )
  newMessageEvent.parameters.push(
    new ethereum.EventParam("message", ethereum.Value.fromString(message))
  )
  newMessageEvent.parameters.push(
    new ethereum.EventParam(
      "timestamp",
      ethereum.Value.fromUnsignedBigInt(timestamp)
    )
  )

  return newMessageEvent
}
