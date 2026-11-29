
const complaints = [];

export function createComplaint(data) {
  const complaint = {
    id: "BV" + Date.now().toString().slice(-8),
    category: data.category,
    district: data.district,
    details: data.details,
    status: "Received (Demo)",
    createdAt: new Date().toISOString()
  };

  complaints.unshift(complaint);

  return complaint;
}

export function getComplaints() {
  return complaints;
}

export function getComplaintById(id) {
  return complaints.find(item => item.id === id);
}

export function updateComplaintStatus(id, status) {
  const complaint = getComplaintById(id);

  if (!complaint) {
    return null;
  }

  complaint.status = status;

  return complaint;
}
