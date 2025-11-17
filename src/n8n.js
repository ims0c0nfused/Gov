const notificationTriggers = {
  contractUpdated: {
    condition: (contract) => contract.status === 'Updated',
    message: (contract) => `Contract ${contract.id} has been updated.`,
    recipients: ['admin@sportsmedia.com'],
  },
  deadlineApproaching: {
    condition: (contract) => {
      const daysLeft = (new Date(contract.deadline) - new Date()) / (1000 * 60 * 60 * 24);
      return daysLeft <= 3;
    },
    message: (contract) => `Contract ${contract.id} deadline is approaching.`,
    recipients: ['alerts@sportsmedia.com'],
  },
};