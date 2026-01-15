import { NewMessage as NewMessageEvent } from "../generated/Guestbook/Guestbook"
import { NewMessage } from "../generated/schema"

export function handleNewMessage(event: NewMessageEvent): void {
  let entity = new NewMessage(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.sender = event.params.sender
  entity.message = event.params.message
  entity.timestamp = event.params.timestamp

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}
