// The only place where leads would leave the server. Delivery is intentionally not connected yet.
export async function deliverLead(kind, lead) {
  // kind is 'quote', 'chat', or 'survey'. Add delivery here later (for example a mail API) and return { delivered: true }.
  return { delivered: false };
}
