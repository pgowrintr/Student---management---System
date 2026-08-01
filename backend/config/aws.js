const AWS = require('aws-sdk');
require('dotenv').config();

AWS.config.update({
  region: process.env.AWS_REGION || 'ap-south-1'
});

// S3 - used to store student resumes & certificates
const s3 = new AWS.S3();

// SNS - used to notify admin on new registrations / uploads
const sns = new AWS.SNS();

// CloudWatch Logs - application monitoring
const cloudwatchlogs = new AWS.CloudWatchLogs();

const publishNotification = async (message, subject) => {
  if (!process.env.SNS_TOPIC_ARN) return;
  try {
    await sns.publish({
      TopicArn: process.env.SNS_TOPIC_ARN,
      Message: message,
      Subject: subject
    }).promise();
  } catch (err) {
    console.error('SNS publish failed:', err.message);
  }
};

module.exports = { s3, sns, cloudwatchlogs, publishNotification };
