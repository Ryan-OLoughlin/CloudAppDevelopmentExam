import { SQSHandler } from "aws-lambda";

export const handler: SQSHandler = async (event) => {
  for (const record of event.Records) {
    const failedInvocation = JSON.parse(record.body);
    console.log("Failed event ", JSON.stringify(failedInvocation.requestPayload));
  }
};
