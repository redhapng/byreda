export const projectTypes = ['One thumbnail', 'A pack of thumbnails', 'Feature design', 'Something else'];
export const budgets = ['Under $50', '$50 to $200', '$200 to $500', 'More than $500'];

export type Inquiry = { name: string; email: string; type: string; budget: string; message: string };
export type Errors = Partial<Record<keyof Inquiry, string>>;

const clean = (v: unknown) => (typeof v === 'string' ? v.normalize('NFC').replace(/[\u0000-\u0009\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g, ' ').trim() : '');

export function validate(input: Record<string, unknown>): { data: Inquiry; errors: Errors } {
  const data: Inquiry = {
    name: clean(input.name).replace(/\n/g, ' '),
    email: clean(input.email),
    type: clean(input.type),
    budget: clean(input.budget),
    message: clean(input.message),
  };
  const errors: Errors = {};
  if (!data.name) errors.name = 'Add your name so I know who to reply to.';
  else if (data.name.length > 80) errors.name = 'Keep the name under 80 characters.';
  if (data.email.length > 254 || !/^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[a-z0-9-]{2,}$/i.test(data.email)) errors.email = 'Enter a full email address, like name@example.com.';
  if (!projectTypes.includes(data.type)) errors.type = 'Choose what you need.';
  if (data.budget && !budgets.includes(data.budget)) errors.budget = 'Choose a budget from the list, or leave it empty.';
  if (data.message.length < 20) errors.message = 'Tell me a little more: at least 20 characters.';
  else if (data.message.length > 1500) errors.message = 'Keep it under 1,500 characters. You can send files later.';
  return { data, errors };
}

/** GitHub Pages has no server, so the form hands the message to the visitor's own email app. */
export const mailto = (to: string, d: Inquiry) =>
  `mailto:${to}?subject=${encodeURIComponent(`New project: ${d.type}, from ${d.name}`)}&body=${encodeURIComponent(
    `Name: ${d.name}\nEmail: ${d.email}\nNeeds: ${d.type}\nBudget: ${d.budget || 'not given'}\n\n${d.message}`.replace(/\n/g, '\r\n'),
  )}`;
