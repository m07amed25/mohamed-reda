import nodemailer from 'nodemailer';
import { Fragment, createElement as h, type ReactNode } from 'react';
import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Row,
  Section,
  Text,
  render,
} from 'react-email';
import type { Inquiry } from './contact.ts';

export type MailMessage = {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
};

type DetailRow = {
  label: string;
  value: string;
  href?: string;
};

const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/m07amed25' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mhmd-reda-ali/' },
  { label: 'Instagram', href: 'https://www.instagram.com/m07amedr/' },
] as const;

const FONT_SANS =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';

const COLORS = {
  surface: '#ffffff',
  ink: '#18181b',
  inkSecondary: '#3f3f46',
  inkMuted: '#71717a',
  border: '#e4e4e7',
  accent: '#166534',
} as const;

const EMAIL_STYLES = `
  @media only screen and (max-width: 600px) {
    .email-container-cell {
      padding: 24px 16px !important;
    }
    .email-title {
      font-size: 20px !important;
      line-height: 1.3 !important;
    }
    .email-header-cell {
      display: block !important;
      width: 100% !important;
      text-align: left !important;
    }
    .email-header-date {
      padding-top: 4px !important;
    }
  }
  @media (prefers-color-scheme: dark) {
    .email-body,
    .email-body > table > tbody > tr > td,
    .email-canvas,
    .email-canvas > tbody > tr > td,
    .email-container,
    .email-container-cell {
      background-color: #0f0f10 !important;
      color: #f4f4f5 !important;
    }
    .email-ink {
      color: #f4f4f5 !important;
    }
    .email-secondary {
      color: #d4d4d8 !important;
    }
    .email-muted {
      color: #a1a1aa !important;
    }
    .email-rule {
      border-top-color: #27272a !important;
    }
    .email-row-divider {
      border-top-color: #27272a !important;
    }
    .email-link {
      color: #86efac !important;
    }
  }
`;

function cleanSingleLine(value: string) {
  return value
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getFirstName(name: string) {
  const first = cleanSingleLine(name).split(' ')[0];
  return first || 'there';
}

function isSafeHttpUrl(value: string) {
  return /^https?:\/\/\S+$/i.test(value);
}

function formatPhoneDigits(phone: string) {
  return phone.replace(/\D/g, '');
}

function formatTelHref(phone: string) {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : undefined;
}

function formatWhatsAppHref(phone: string) {
  const digits = formatPhoneDigits(phone);
  return digits.length >= 7 ? `https://wa.me/${digits}` : undefined;
}

function formatPhoneCountry(code: string) {
  if (!code) return '';
  try {
    return countryNames.of(code) ?? code;
  } catch {
    return code;
  }
}

function formatDateStamp(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

function buildOwnerSubject(inquiry: Inquiry) {
  const name = cleanSingleLine(inquiry.name);
  const qualifier = cleanSingleLine(inquiry.projectType || inquiry.company);
  const base = qualifier ? `New inquiry from ${name} · ${qualifier}` : `New inquiry from ${name}`;
  return base.length > 140 ? `${base.slice(0, 137)}...` : base;
}

function buildReceiptSubject(inquiry: Inquiry) {
  const firstName = getFirstName(inquiry.name);
  return `Thanks for reaching out, ${firstName} — Mohamed Reda`;
}

function buildOwnerPreview(inquiry: Inquiry) {
  const parts = [
    inquiry.company,
    inquiry.projectType,
    inquiry.budget ? `${inquiry.budget} ${inquiry.budgetCurrency}` : '',
    inquiry.timeline,
  ]
    .map(cleanSingleLine)
    .filter(Boolean);
  const snippet = cleanSingleLine(inquiry.message).slice(0, 90);
  const prefix = parts.length ? `${parts.join(' · ')} — ` : '';
  return `${prefix}${snippet}`.slice(0, 150);
}

function buildReceiptPreview(inquiry: Inquiry) {
  const firstName = getFirstName(inquiry.name);
  return `Hi ${firstName}, I received your project inquiry and will review it soon. Here’s a copy for your records.`;
}

function getClientDetailRows(inquiry: Inquiry): DetailRow[] {
  const phoneCountryName = formatPhoneCountry(inquiry.phoneCountry);
  const rawRows: DetailRow[] = [
    { label: 'Name', value: inquiry.name },
    { label: 'Email', value: inquiry.email, href: `mailto:${cleanSingleLine(inquiry.email)}` },
    { label: 'Phone', value: inquiry.phone, href: formatTelHref(inquiry.phone) },
    { label: 'Phone country', value: phoneCountryName },
    { label: 'Job title', value: inquiry.jobTitle },
    { label: 'Company', value: inquiry.company },
    {
      label: 'Company website',
      value: inquiry.companyWebsite,
      href: isSafeHttpUrl(inquiry.companyWebsite) ? inquiry.companyWebsite : undefined,
    },
    { label: 'City and country', value: inquiry.location },
    {
      label: 'Professional profile',
      value: inquiry.profileUrl,
      href: isSafeHttpUrl(inquiry.profileUrl) ? inquiry.profileUrl : undefined,
    },
    { label: 'Preferred contact method', value: inquiry.preferredContact },
    { label: 'Team size', value: inquiry.teamSize },
    { label: 'How you found me', value: inquiry.referral },
  ];
  return rawRows.filter((row) => Boolean(row.value));
}

function getProjectDetailRows(inquiry: Inquiry): DetailRow[] {
  const rawRows: DetailRow[] = [
    { label: 'Project type', value: inquiry.projectType },
    {
      label: 'Budget',
      value: inquiry.budget ? `${inquiry.budget} ${inquiry.budgetCurrency}` : '',
    },
    { label: 'Timeline', value: inquiry.timeline },
  ];
  return rawRows.filter((row) => Boolean(row.value));
}

function renderMultilineText(text: string): ReactNode[] {
  return text
    .split(/\r?\n/)
    .flatMap((part, index) => (index > 0 ? [h('br', { key: `br-${index}` }), part] : [part]));
}

function renderSectionHeading(title: string) {
  return h(
    Text,
    {
      className: 'email-muted',
      style: {
        margin: '0 0 12px',
        fontSize: '11px',
        fontWeight: '600',
        letterSpacing: '0.08em',
        textTransform: 'uppercase' as const,
        color: COLORS.inkMuted,
        fontFamily: FONT_SANS,
        lineHeight: '1.4',
      },
    },
    title,
  );
}

function renderMessageBlock(message: string, title: string) {
  return h(
    Section,
    { style: { marginBottom: '28px' } },
    renderSectionHeading(title),
    h(
      Text,
      {
        className: 'email-ink',
        style: {
          margin: '0',
          fontSize: '15px',
          lineHeight: '1.65',
          color: COLORS.ink,
          fontFamily: FONT_SANS,
          overflowWrap: 'anywhere',
          wordBreak: 'break-word',
        },
      },
      ...renderMultilineText(message),
    ),
  );
}

function renderDetailsList(title: string, rows: DetailRow[]) {
  if (!rows.length) return null;

  return h(
    Section,
    { style: { marginBottom: '28px' } },
    renderSectionHeading(title),
    ...rows.map((row, index) =>
      h(
        Section,
        {
          key: row.label,
          className: index > 0 ? 'email-row-divider' : undefined,
          style: {
            borderTop: index > 0 ? `1px solid ${COLORS.border}` : 'none',
            paddingTop: index > 0 ? '10px' : '0',
            paddingBottom: index < rows.length - 1 ? '10px' : '0',
          },
        },
        h(
          Text,
          {
            className: 'email-muted',
            style: {
              margin: '0 0 2px',
              fontSize: '12px',
              fontWeight: '500',
              lineHeight: '1.4',
              color: COLORS.inkMuted,
              fontFamily: FONT_SANS,
            },
          },
          row.label,
        ),
        h(
          Text,
          {
            className: 'email-ink',
            style: {
              margin: '0',
              fontSize: '14px',
              lineHeight: '1.5',
              color: COLORS.ink,
              fontFamily: FONT_SANS,
              overflowWrap: 'anywhere',
              wordBreak: 'break-word',
            },
          },
          row.href
            ? h(
                Link,
                {
                  href: row.href,
                  className: 'email-link',
                  style: {
                    color: COLORS.accent,
                    textDecoration: 'underline',
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  },
                },
                row.value,
              )
            : row.value,
        ),
      ),
    ),
  );
}

function renderTopBar(dateLabel: string) {
  return h(
    Section,
    { style: { marginBottom: '20px' } },
    h(
      Row,
      null,
      h(
        Column,
        {
          className: 'email-header-cell',
          style: { verticalAlign: 'baseline' },
        },
        h(
          Text,
          {
            className: 'email-ink',
            style: {
              margin: '0',
              fontSize: '12px',
              fontWeight: '600',
              letterSpacing: '0.06em',
              textTransform: 'uppercase' as const,
              color: COLORS.ink,
              fontFamily: FONT_SANS,
              lineHeight: '1.4',
            },
          },
          'Mohamed Reda',
        ),
      ),
      h(
        Column,
        {
          className: 'email-header-cell email-header-date',
          style: { textAlign: 'right' as const, verticalAlign: 'baseline' },
        },
        h(
          Text,
          {
            className: 'email-muted',
            style: {
              margin: '0',
              fontSize: '12px',
              color: COLORS.inkMuted,
              fontFamily: FONT_SANS,
              lineHeight: '1.4',
            },
          },
          dateLabel,
        ),
      ),
    ),
  );
}

function renderOwnerActions(inquiry: Inquiry) {
  const replySubject = encodeURIComponent(
    inquiry.projectType ? `Re: ${cleanSingleLine(inquiry.projectType)} inquiry` : 'Re: Your project inquiry',
  );
  const actions: Array<{ label: string; href: string }> = [
    {
      label: 'Reply',
      href: `mailto:${cleanSingleLine(inquiry.email)}?subject=${replySubject}`,
    },
  ];
  const whatsAppHref = formatWhatsAppHref(inquiry.phone);
  if (whatsAppHref) {
    actions.push({ label: 'WhatsApp', href: whatsAppHref });
  }
  const telHref = formatTelHref(inquiry.phone);
  if (telHref) {
    actions.push({ label: 'Call', href: telHref });
  }

  return h(
    Text,
    {
      className: 'email-muted',
      style: {
        margin: '0 0 28px',
        fontSize: '14px',
        lineHeight: '1.5',
        color: COLORS.inkMuted,
        fontFamily: FONT_SANS,
      },
    },
    ...actions.flatMap((action, index) => [
      ...(index > 0 ? ['  ·  '] : []),
      h(
        Link,
        {
          key: action.label,
          href: action.href,
          className: 'email-link',
          style: {
            color: COLORS.accent,
            fontWeight: '500',
            textDecoration: 'underline',
          },
        },
        action.label,
      ),
    ]),
  );
}

function formatFollowUpChannel(preferredContact: string) {
  if (preferredContact === 'WhatsApp') return 'WhatsApp';
  if (preferredContact === 'Phone call') return 'a phone call';
  return 'email';
}

function renderEmailShell(
  preview: string,
  dateLabel: string,
  content: ReactNode,
  footer: ReactNode,
) {
  return h(
    Html,
    { lang: 'en' },
    h(
      Head,
      null,
      h('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }),
      h('meta', { name: 'color-scheme', content: 'light dark' }),
      h('meta', { name: 'supported-color-schemes', content: 'light dark' }),
      h('style', { dangerouslySetInnerHTML: { __html: EMAIL_STYLES } }),
    ),
    h(Preview, null, preview),
    h(
      Body,
      {
        className: 'email-body',
        style: {
          margin: '0',
          padding: '0',
          backgroundColor: COLORS.surface,
          color: COLORS.ink,
          fontFamily: FONT_SANS,
        },
      },
      h(
        Section,
        {
          className: 'email-canvas',
          style: {
            width: '100%',
            backgroundColor: COLORS.surface,
          },
        },
        h(
          Container,
          {
            className: 'email-container',
            tdClassName: 'email-container-cell',
            style: {
              width: '100%',
              maxWidth: '560px',
              margin: '0 auto',
              padding: '36px 24px',
              backgroundColor: COLORS.surface,
            },
          },
          renderTopBar(dateLabel),
          h(Hr, {
            className: 'email-rule',
            style: { borderTop: `1px solid ${COLORS.border}`, margin: '0 0 28px' },
          }),
          content,
          h(Hr, {
            className: 'email-rule',
            style: { borderTop: `1px solid ${COLORS.border}`, margin: '28px 0 20px' },
          }),
          footer,
        ),
      ),
    ),
  );
}

function renderPlainText(inquiry: Inquiry, isCopy: boolean) {
  const clientRows = getClientDetailRows(inquiry);
  const projectRows = getProjectDetailRows(inquiry);
  const lines: string[] = [];

  if (isCopy) {
    lines.push(`Hi ${getFirstName(inquiry.name)},`);
    lines.push('');
    lines.push(
      'Thanks for reaching out. I’ve received your project inquiry and will review it soon. Here’s a copy of what you sent:',
    );
  } else {
    lines.push(`New portfolio inquiry from ${inquiry.name}`);
    const roleCompany = [inquiry.jobTitle, inquiry.company].filter(Boolean).join(' at ');
    const meta = [roleCompany, inquiry.location].filter(Boolean).join(' · ');
    if (meta) lines.push(meta);
  }

  lines.push('');
  lines.push('PROJECT MESSAGE');
  lines.push('----------------------------------------');
  lines.push(inquiry.message);

  if (projectRows.length) {
    lines.push('');
    lines.push('PROJECT DETAILS');
    lines.push('----------------------------------------');
    for (const row of projectRows) {
      lines.push(`${row.label}: ${row.value}`);
    }
  }

  if (clientRows.length) {
    lines.push('');
    lines.push('CLIENT DETAILS');
    lines.push('----------------------------------------');
    for (const row of clientRows) {
      lines.push(`${row.label}: ${row.value}`);
    }
  }

  if (isCopy) {
    const followUpChannel = formatFollowUpChannel(inquiry.preferredContact);
    lines.push('');
    lines.push(
      `I’ll follow up via ${followUpChannel} within 1–2 business days. Reply directly to this email if you’d like to add anything.`,
    );
    lines.push('');
    lines.push('Best,');
    lines.push('Mohamed Reda');
    lines.push('Full-Stack Web Developer');
    lines.push(SOCIAL_LINKS.map((item) => `${item.label}: ${item.href}`).join(' | '));
  } else {
    lines.push('');
    lines.push(`Reply directly to this email to respond to ${inquiry.name} (${inquiry.email}).`);
  }

  return lines.join('\n');
}

export async function renderOwnerEmail(inquiry: Inquiry, sentAt = new Date()) {
  const clientRows = getClientDetailRows(inquiry);
  const projectRows = getProjectDetailRows(inquiry);
  const roleCompany = [inquiry.jobTitle, inquiry.company].filter(Boolean).join(' at ');
  const subtitle = [roleCompany, inquiry.location].filter(Boolean).join(' · ');
  const dateLabel = formatDateStamp(sentAt);

  const element = renderEmailShell(
    buildOwnerPreview(inquiry),
    dateLabel,
    h(
      Fragment,
      null,
      h(
        Heading,
        {
          as: 'h1',
          className: 'email-title email-ink',
          style: {
            margin: subtitle ? '0 0 4px' : '0 0 12px',
            fontSize: '22px',
            fontWeight: '600',
            letterSpacing: '-0.02em',
            lineHeight: '1.25',
            color: COLORS.ink,
            fontFamily: FONT_SANS,
            overflowWrap: 'anywhere',
            wordBreak: 'break-word',
          },
        },
        inquiry.name,
      ),
      subtitle &&
        h(
          Text,
          {
            className: 'email-muted',
            style: {
              margin: '0 0 12px',
              fontSize: '14px',
              lineHeight: '1.5',
              color: COLORS.inkMuted,
              fontFamily: FONT_SANS,
              overflowWrap: 'anywhere',
              wordBreak: 'break-word',
            },
          },
          subtitle,
        ),
      renderOwnerActions(inquiry),
      renderMessageBlock(inquiry.message, 'Message'),
      renderDetailsList('Project details', projectRows),
      renderDetailsList('Client details', clientRows),
    ),
    h(
      Text,
      {
        className: 'email-muted',
        style: {
          margin: '0',
          fontSize: '12px',
          lineHeight: '1.5',
          color: COLORS.inkMuted,
          fontFamily: FONT_SANS,
          overflowWrap: 'anywhere',
          wordBreak: 'break-word',
        },
      },
      `Portfolio contact form · Reply directly to respond to ${inquiry.name} (${inquiry.email}).`,
    ),
  );

  const html = await render(element);
  return {
    subject: buildOwnerSubject(inquiry),
    html,
    text: renderPlainText(inquiry, false),
  };
}

export async function renderReceiptEmail(inquiry: Inquiry, sentAt = new Date()) {
  const clientRows = getClientDetailRows(inquiry);
  const projectRows = getProjectDetailRows(inquiry);
  const firstName = getFirstName(inquiry.name);
  const followUpChannel = formatFollowUpChannel(inquiry.preferredContact);
  const dateLabel = formatDateStamp(sentAt);

  const element = renderEmailShell(
    buildReceiptPreview(inquiry),
    dateLabel,
    h(
      Fragment,
      null,
      h(
        Heading,
        {
          as: 'h1',
          className: 'email-title email-ink',
          style: {
            margin: '0 0 12px',
            fontSize: '22px',
            fontWeight: '600',
            letterSpacing: '-0.02em',
            lineHeight: '1.25',
            color: COLORS.ink,
            fontFamily: FONT_SANS,
            overflowWrap: 'anywhere',
            wordBreak: 'break-word',
          },
        },
        `Thanks for reaching out, ${firstName}.`,
      ),
      h(
        Text,
        {
          className: 'email-secondary',
          style: {
            margin: '0 0 28px',
            fontSize: '15px',
            lineHeight: '1.6',
            color: COLORS.inkSecondary,
            fontFamily: FONT_SANS,
          },
        },
        `I’ve received your inquiry and will follow up via ${followUpChannel} within 1–2 business days. Here is a copy of what you sent for your records.`,
      ),
      renderMessageBlock(inquiry.message, 'Your message'),
      renderDetailsList('Project details', projectRows),
      renderDetailsList('Client details', clientRows),
      h(
        Text,
        {
          className: 'email-secondary',
          style: {
            margin: '0 0 20px',
            fontSize: '14px',
            lineHeight: '1.6',
            color: COLORS.inkSecondary,
            fontFamily: FONT_SANS,
          },
        },
        'Reply directly to this email if you’d like to add anything.',
      ),
      h(
        Text,
        {
          className: 'email-ink',
          style: {
            margin: '0',
            fontSize: '15px',
            lineHeight: '1.55',
            color: COLORS.ink,
            fontFamily: FONT_SANS,
          },
        },
        'Best,',
        h('br'),
        h('strong', null, 'Mohamed Reda'),
        h('br'),
        h(
          'span',
          { className: 'email-muted', style: { fontSize: '13px', color: COLORS.inkMuted } },
          'Full-Stack Web Developer',
        ),
      ),
    ),
    h(
      Section,
      null,
      h(
        Text,
        {
          className: 'email-muted',
          style: {
            margin: '0 0 6px',
            fontSize: '12px',
            lineHeight: '1.5',
            color: COLORS.inkMuted,
            fontFamily: FONT_SANS,
          },
        },
        ...SOCIAL_LINKS.flatMap((item, index) => [
          ...(index > 0 ? ['  ·  '] : []),
          h(
            Link,
            {
              key: item.label,
              href: item.href,
              className: 'email-link',
              style: {
                color: COLORS.accent,
                fontWeight: '500',
                textDecoration: 'none',
              },
            },
            item.label,
          ),
        ]),
      ),
      h(
        Text,
        {
          className: 'email-muted',
          style: {
            margin: '0',
            fontSize: '11px',
            color: COLORS.inkMuted,
            fontFamily: FONT_SANS,
          },
        },
        `© ${sentAt.getUTCFullYear()} Mohamed Reda`,
      ),
    ),
  );

  const html = await render(element);
  return {
    subject: buildReceiptSubject(inquiry),
    html,
    text: renderPlainText(inquiry, true),
  };
}

export function createContactDelivery(
  mailbox: string,
  send: (message: MailMessage) => Promise<unknown>,
) {
  return async (inquiry: Inquiry) => {
    const sentAt = new Date();
    const ownerEmail = await renderOwnerEmail(inquiry, sentAt);
    await send({
      from: mailbox,
      to: mailbox,
      replyTo: inquiry.email,
      ...ownerEmail,
    });

    // The inquiry has been delivered; a failed receipt should not prompt a duplicate submission.
    try {
      const receiptEmail = await renderReceiptEmail(inquiry, sentAt);
      await send({
        from: mailbox,
        to: inquiry.email,
        replyTo: mailbox,
        headers: { 'Auto-Submitted': 'auto-replied' },
        ...receiptEmail,
      });
      return true;
    } catch {
      console.error('Contact receipt delivery failed.');
      return false;
    }
  };
}

export function createGmailDelivery(env: Readonly<Record<string, string | undefined>>) {
  const user = env.GMAIL_USER?.trim();
  const pass = env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (!user || !pass) return undefined;

  const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
  });
  return createContactDelivery(user, (message) => transport.sendMail(message));
}
