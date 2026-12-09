/* eslint-disable import/extensions, import/no-absolute-path */
import { SNSHandler } from "aws-lambda";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { DBEventItem, Event, EventType, VenueType } from "../shared/types";
import { createDDbDocClient } from "../shared/db";

const ddbDocClient = createDDbDocClient();

export const handler: SNSHandler = async (event) => {
  console.log("Event ", JSON.stringify(event));

  const notification = event.Records[0].Sns;
  const message = JSON.parse(notification.Message) as Event;
  const item: DBEventItem = {
    ...message,
    venueType: notification.MessageAttributes.venue_type.Value as VenueType,
    eventType: notification.MessageAttributes.event_type.Value as EventType,
  };

  if (item.eventType === "Sport" && item.venueType === "Theatre") {
    throw new Error("A Sport event cannot be held in a Theatre");
  }

  await ddbDocClient.send(
    new PutCommand({
      TableName: process.env.TABLE_NAME,
      Item: item,
    })
  );
};
