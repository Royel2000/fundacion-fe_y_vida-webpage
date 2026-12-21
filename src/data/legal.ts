import type { Locale } from './content/types';

export const legalPageKeys = ['privacy', 'terms', 'refunds'] as const;
export type LegalPageKey = (typeof legalPageKeys)[number];

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalPageCopy {
  eyebrow: string;
  title: string;
  updated: string;
  sections: LegalSection[];
}

const contactEmail = 'info@feyvidafundacion.com';

export const legalContent: Record<Locale, Record<LegalPageKey, LegalPageCopy>> = {
  es: {
    privacy: {
      eyebrow: 'Legal',
      title: 'Aviso de privacidad',
      updated: 'Última actualización: diciembre de 2026',
      sections: [
        {
          heading: '1. Responsable de tus datos',
          paragraphs: [
            'Fundación Fe y Vida (la “Fundación”), con domicilio en Nayarit, México, es responsable del tratamiento de los datos personales que recopila a través de este sitio y de sus canales de contacto y donación.',
            `Si tienes dudas sobre este aviso o sobre tus datos, escríbenos a ${contactEmail}.`,
          ],
        },
        {
          heading: '2. Qué datos recopilamos',
          paragraphs: [
            'Los datos que nos proporcionas directamente: nombre, correo electrónico, teléfono y el mensaje que envías por los formularios de contacto o por correo.',
            'Los datos relacionados con donativos: monto, moneda, frecuencia, correo electrónico, país y el identificador de la transacción que genera la plataforma de pago.',
            'Datos técnicos generados al navegar: dirección IP, tipo de navegador y dispositivo, páginas visitadas y métricas de uso agregadas.',
          ],
        },
        {
          heading: '3. Datos de pago',
          paragraphs: [
            'No recibimos ni almacenamos números de tarjeta, códigos de seguridad ni contraseñas de pago. Los pagos con tarjeta se procesan directamente por Stripe, Inc., que aplica su propio aviso de privacidad.',
            'Si donas por PayPal, WhyDonate o Zelle, el tratamiento de tus datos se rige también por las políticas de esas plataformas.',
          ],
        },
        {
          heading: '4. Para qué usamos tus datos',
          paragraphs: [
            'Procesar y registrar tus donativos, emitir comprobantes y, cuando corresponda, recibos.',
            'Responder tus preguntas, solicitudes de voluntariado o de colaboración.',
            'Operar, proteger y mejorar el sitio, así como medir su uso de forma agregada.',
            'Cumplir obligaciones legales, fiscales y contables aplicables.',
          ],
        },
        {
          heading: '5. Con quién los compartimos',
          paragraphs: [
            'Con proveedores que prestan servicios necesarios para operar: plataformas de pago (Stripe, PayPal, WhyDonate, Zelle), alojamiento del sitio (Vercel) y servicios de correo o analítica.',
            'Con autoridades cuando exista una obligación legal o una orden válida.',
            'No vendemos ni rentamos tus datos personales.',
          ],
        },
        {
          heading: '6. Conservación',
          paragraphs: [
            'Conservamos los datos durante el tiempo necesario para las finalidades descritas y para cumplir obligaciones fiscales, contables o legales. Después los eliminamos o anonimizamos de forma segura.',
          ],
        },
        {
          heading: '7. Tus derechos',
          paragraphs: [
            `Puedes solicitar el acceso, la rectificación, la cancelación o la oposición al tratamiento de tus datos (derechos ARCO), así como revocar tu consentimiento, escribiendo a ${contactEmail}. Indica tu nombre, el derecho que deseas ejercer y un medio para contactarte.`,
            'Si consideras que no atendimos correctamente tu solicitud, puedes acudir a la autoridad de protección de datos competente en México.',
          ],
        },
        {
          heading: '8. Cookies y analítica',
          paragraphs: [
            'El sitio usa cookies y almacenamiento local necesarios para su funcionamiento y para medir el uso de forma agregada. Puedes bloquear o eliminar cookies desde la configuración de tu navegador; algunas funciones podrían dejar de operar.',
          ],
        },
        {
          heading: '9. Menores de edad',
          paragraphs: [
            'El sitio y los donativos no están dirigidos a menores de 18 años. No recopilamos intencionalmente datos de menores; si detectamos alguno, lo eliminaremos.',
          ],
        },
        {
          heading: '10. Cambios a este aviso',
          paragraphs: [
            'Podemos actualizar este aviso para reflejar cambios legales o de operación. La versión vigente estará publicada en esta página con su fecha de actualización.',
          ],
        },
      ],
    },
    terms: {
      eyebrow: 'Legal',
      title: 'Términos de uso',
      updated: 'Última actualización: diciembre de 2026',
      sections: [
        {
          heading: '1. Aceptación',
          paragraphs: [
            'Al usar este sitio aceptas estos términos. Si no estás de acuerdo, te pedimos no utilizarlo.',
          ],
        },
        {
          heading: '2. Uso del sitio',
          paragraphs: [
            'Puedes usar el sitio para conocer a la Fundación, contactarla y hacer donativos. No está permitido usarlo de forma ilícita, intentar interrumpirlo o acceder a sistemas y datos sin autorización.',
          ],
        },
        {
          heading: '3. Contenido y propiedad intelectual',
          paragraphs: [
            'Los textos, fotografías, gráficos, logotipos y demás contenido son propiedad de la Fundación o se usan con autorización. Puedes compartir enlaces y citar contenido con atribución; no puedes reproducirlo con fines comerciales sin permiso previo por escrito.',
          ],
        },
        {
          heading: '4. Donativos',
          paragraphs: [
            'Los donativos son voluntarios y se destinan a los programas de la Fundación. No corresponden a la compra de un producto o servicio.',
            'Los pagos en línea son procesados por Stripe u otras plataformas externas. En tu estado de cuenta el cargo puede aparecer como “FE Y VIDA FUNDACION”.',
            'La Fundación no ofrece asesoría fiscal. La deducibilidad de un donativo depende de la legislación aplicable y de la documentación que se emita.',
          ],
        },
        {
          heading: '5. Enlaces a terceros',
          paragraphs: [
            'El sitio puede enlazar a plataformas externas (Stripe, PayPal, WhyDonate, Zelle, redes sociales). No controlamos su contenido ni sus políticas; revísalas antes de usarlas.',
          ],
        },
        {
          heading: '6. Exactitud de la información',
          paragraphs: [
            'Procuramos que la información del sitio sea correcta y actual, pero puede contener errores o cambios sin aviso previo. Las fechas y detalles de proyectos y brigadas pueden ajustarse.',
          ],
        },
        {
          heading: '7. Limitación de responsabilidad',
          paragraphs: [
            'El sitio se ofrece “tal como está”. En la medida permitida por la ley, la Fundación no responde por daños indirectos derivados del uso del sitio o de servicios de terceros.',
          ],
        },
        {
          heading: '8. Ley aplicable',
          paragraphs: [
            'Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Cualquier controversia se someterá a los tribunales competentes de Nayarit, México, sin perjuicio de los derechos que la ley reconozca al usuario.',
          ],
        },
        {
          heading: '9. Contacto',
          paragraphs: [
            `Para dudas sobre estos términos escribe a ${contactEmail}.`,
          ],
        },
      ],
    },
    refunds: {
      eyebrow: 'Legal',
      title: 'Política de reembolsos',
      updated: 'Última actualización: diciembre de 2026',
      sections: [
        {
          heading: '1. Donativos',
          paragraphs: [
            'Los donativos son aportaciones voluntarias destinadas a los programas de la Fundación y, por regla general, no son reembolsables. Aun así, revisamos con cuidado cada caso cuando hubo un error.',
          ],
        },
        {
          heading: '2. Cuándo revisamos un reembolso',
          paragraphs: [
            'Cargo duplicado o monto incorrecto.',
            'Donativo no autorizado por el titular del medio de pago o realizado por error.',
            'Otro caso excepcional que justifiques (por ejemplo, una emergencia inmediata del donante).',
          ],
        },
        {
          heading: '3. Cómo solicitarlo',
          paragraphs: [
            `Escribe a ${contactEmail} con el asunto “Reembolso de donativo” e incluye: nombre, correo usado al donar, fecha, monto, moneda y el identificador o comprobante del pago.`,
            'Te recomendamos solicitarlo dentro de los 30 días naturales posteriores al cargo.',
          ],
        },
        {
          heading: '4. Tiempos de respuesta',
          paragraphs: [
            'Respondemos en un plazo de 5 a 10 días hábiles. Si se aprueba, el reembolso se hace al medio de pago original y puede tardar de 5 a 10 días hábiles adicionales en reflejarse, según Stripe o tu banco.',
          ],
        },
        {
          heading: '5. Donativos recurrentes',
          paragraphs: [
            'Puedes cancelar una suscripción mensual desde el recibo de Stripe o escribiéndonos. La cancelación aplica a los cargos futuros; los meses ya cobrados no se reembolsan salvo error comprobado.',
          ],
        },
        {
          heading: '6. PayPal, WhyDonate y Zelle',
          paragraphs: [
            'Cuando el donativo se hizo por una plataforma externa, además aplican sus propias políticas de reembolso. Podemos ayudarte a orientar la solicitud.',
          ],
        },
        {
          heading: '7. Contracargos',
          paragraphs: [
            'Si detectas un cargo que no reconoces, contáctanos antes de iniciar un contracargo con tu banco: casi siempre lo resolvemos más rápido por correo.',
          ],
        },
        {
          heading: '8. Contacto',
          paragraphs: [
            `Para cualquier duda sobre reembolsos: ${contactEmail}.`,
          ],
        },
      ],
    },
  },
  en: {
    privacy: {
      eyebrow: 'Legal',
      title: 'Privacy notice',
      updated: 'Last updated: December 2026',
      sections: [
        {
          heading: '1. Who is responsible',
          paragraphs: [
            'Fe y Vida Foundation (the “Foundation”), based in Nayarit, Mexico, is responsible for the personal data collected through this website and through its contact and donation channels.',
            `If you have questions about this notice or your data, email us at ${contactEmail}.`,
          ],
        },
        {
          heading: '2. Data we collect',
          paragraphs: [
            'Data you give us directly: name, email address, phone number and the message you send through contact forms or email.',
            'Donation-related data: amount, currency, frequency, email address, country and the transaction identifier generated by the payment platform.',
            'Technical data generated while browsing: IP address, browser and device type, pages visited and aggregated usage metrics.',
          ],
        },
        {
          heading: '3. Payment data',
          paragraphs: [
            'We do not receive or store card numbers, security codes or payment passwords. Card payments are processed directly by Stripe, Inc., which applies its own privacy policy.',
            'If you donate through PayPal, WhyDonate or Zelle, those platforms’ policies also apply.',
          ],
        },
        {
          heading: '4. How we use your data',
          paragraphs: [
            'To process and record your donations and to issue receipts where applicable.',
            'To answer your questions and your volunteering or partnership requests.',
            'To operate, protect and improve the website and measure its use in aggregate.',
            'To comply with applicable legal, tax and accounting obligations.',
          ],
        },
        {
          heading: '5. Who we share it with',
          paragraphs: [
            'With providers that perform services needed to operate: payment platforms (Stripe, PayPal, WhyDonate, Zelle), website hosting (Vercel) and email or analytics services.',
            'With authorities when there is a legal obligation or a valid order.',
            'We do not sell or rent your personal data.',
          ],
        },
        {
          heading: '6. Retention',
          paragraphs: [
            'We keep data for as long as needed for the purposes described and to meet tax, accounting or legal obligations. After that we delete or anonymize it securely.',
          ],
        },
        {
          heading: '7. Your rights',
          paragraphs: [
            `You may request access to, correction of, deletion of or objection to the processing of your data, and withdraw your consent, by writing to ${contactEmail}. Include your name, the right you wish to exercise and a way to contact you.`,
            'If you believe we did not handle your request properly, you may contact the competent data protection authority in Mexico.',
          ],
        },
        {
          heading: '8. Cookies and analytics',
          paragraphs: [
            'The site uses cookies and local storage needed to operate and to measure usage in aggregate. You can block or delete cookies in your browser settings; some features may stop working.',
          ],
        },
        {
          heading: '9. Minors',
          paragraphs: [
            'The site and donations are not directed to children under 18. We do not knowingly collect data from minors; if we detect any, we will delete it.',
          ],
        },
        {
          heading: '10. Changes',
          paragraphs: [
            'We may update this notice to reflect legal or operational changes. The current version will be published on this page with its update date.',
          ],
        },
      ],
    },
    terms: {
      eyebrow: 'Legal',
      title: 'Terms of use',
      updated: 'Last updated: December 2026',
      sections: [
        {
          heading: '1. Acceptance',
          paragraphs: [
            'By using this website you accept these terms. If you do not agree, please do not use it.',
          ],
        },
        {
          heading: '2. Use of the site',
          paragraphs: [
            'You may use the site to learn about the Foundation, contact it and make donations. You may not use it unlawfully, attempt to disrupt it or access systems and data without authorization.',
          ],
        },
        {
          heading: '3. Content and intellectual property',
          paragraphs: [
            'Texts, photographs, graphics, logos and other content are owned by the Foundation or used with permission. You may share links and quote content with attribution; you may not reproduce it for commercial purposes without prior written permission.',
          ],
        },
        {
          heading: '4. Donations',
          paragraphs: [
            'Donations are voluntary and support the Foundation’s programs. They do not correspond to the purchase of a product or service.',
            'Online payments are processed by Stripe or other external platforms. The charge may appear on your statement as “FE Y VIDA FUNDACION”.',
            'The Foundation does not provide tax advice. The deductibility of a donation depends on applicable law and the documentation issued.',
          ],
        },
        {
          heading: '5. Third-party links',
          paragraphs: [
            'The site may link to external platforms (Stripe, PayPal, WhyDonate, Zelle, social media). We do not control their content or policies; review them before use.',
          ],
        },
        {
          heading: '6. Accuracy of information',
          paragraphs: [
            'We aim to keep the information on the site correct and current, but it may contain errors or change without notice. Project and brigade dates and details may be adjusted.',
          ],
        },
        {
          heading: '7. Limitation of liability',
          paragraphs: [
            'The site is provided “as is”. To the extent permitted by law, the Foundation is not liable for indirect damages arising from use of the site or third-party services.',
          ],
        },
        {
          heading: '8. Governing law',
          paragraphs: [
            'These terms are governed by the laws of the United Mexican States. Any dispute will be submitted to the competent courts of Nayarit, Mexico, without prejudice to the rights granted to users by law.',
          ],
        },
        {
          heading: '9. Contact',
          paragraphs: [
            `Questions about these terms: ${contactEmail}.`,
          ],
        },
      ],
    },
    refunds: {
      eyebrow: 'Legal',
      title: 'Refund policy',
      updated: 'Last updated: December 2026',
      sections: [
        {
          heading: '1. Donations',
          paragraphs: [
            'Donations are voluntary contributions to the Foundation’s programs and are generally non-refundable. We still review every case carefully when an error occurred.',
          ],
        },
        {
          heading: '2. When we review a refund',
          paragraphs: [
            'Duplicate charge or incorrect amount.',
            'Donation not authorized by the cardholder or made by mistake.',
            'Another exceptional case you can justify (for example, an immediate emergency for the donor).',
          ],
        },
        {
          heading: '3. How to request one',
          paragraphs: [
            `Email ${contactEmail} with the subject “Donation refund” and include: name, email used to donate, date, amount, currency and the payment identifier or receipt.`,
            'We recommend requesting it within 30 calendar days of the charge.',
          ],
        },
        {
          heading: '4. Response times',
          paragraphs: [
            'We respond within 5 to 10 business days. If approved, the refund is issued to the original payment method and may take an additional 5 to 10 business days to appear, depending on Stripe or your bank.',
          ],
        },
        {
          heading: '5. Recurring donations',
          paragraphs: [
            'You can cancel a monthly subscription from the Stripe receipt or by emailing us. Cancellation applies to future charges; months already charged are not refunded unless a proven error occurred.',
          ],
        },
        {
          heading: '6. PayPal, WhyDonate and Zelle',
          paragraphs: [
            'When a donation was made through an external platform, its own refund policies also apply. We can help guide the request.',
          ],
        },
        {
          heading: '7. Chargebacks',
          paragraphs: [
            'If you see a charge you do not recognize, contact us before filing a chargeback with your bank: we can usually resolve it faster by email.',
          ],
        },
        {
          heading: '8. Contact',
          paragraphs: [
            `For any refund question: ${contactEmail}.`,
          ],
        },
      ],
    },
  },
};
