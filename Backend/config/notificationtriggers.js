const triggers = require('./config/notificationTriggers');

if (triggers.contractUpdated.condition(contract)) {
  sendNotification(triggers.contractUpdated.message(contract));
}