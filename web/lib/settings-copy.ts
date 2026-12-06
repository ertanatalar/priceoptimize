const settingsCopy = {
  tr: {
    description: 'Hesabınızı, dil tercihinizi ve veri erişiminizi yönetin.',
    visibility: 'Veri görünürlüğü', role: 'Hesap rolü', download: 'Verilerimi indir',
    organizationNotice: 'Müşteri listesi herkese açık değildir. Yalnızca kuruluşunuzdaki yetkili ekip üyeleri bu listeyi görebilir; müşteri hesapları yalnızca kendi kayıtlarına erişir.',
    clientNotice: 'Yalnızca size bağlı müşteri kayıtlarına erişebilirsiniz. Kuruluşun diğer müşterileri size gösterilmez.',
    roles: { owner: 'Kuruluş sahibi', admin: 'Yönetici', analyst: 'Analist', viewer: 'Görüntüleyici' },
  },
  en: {
    description: 'Manage your account, language preference and access to your data.',
    visibility: 'Data visibility', role: 'Account role', download: 'Download my data',
    organizationNotice: 'The client list is not public. Only authorized team members in your organization can view it; client accounts can access only their own records.',
    clientNotice: 'You can access only the client records linked to you. Other clients in the organization are not shown.',
    roles: { owner: 'Organization owner', admin: 'Administrator', analyst: 'Analyst', viewer: 'Viewer' },
  },
  de: {
    description: 'Verwalten Sie Ihr Konto, Ihre Sprache und den Zugriff auf Ihre Daten.',
    visibility: 'Datensichtbarkeit', role: 'Kontorolle', download: 'Meine Daten herunterladen',
    organizationNotice: 'Die Kundenliste ist nicht öffentlich. Nur berechtigte Teammitglieder Ihrer Organisation können sie sehen; Kundenkonten haben nur Zugriff auf ihre eigenen Datensätze.',
    clientNotice: 'Sie können nur auf die Ihnen zugeordneten Kundendaten zugreifen. Andere Kunden der Organisation werden nicht angezeigt.',
    roles: { owner: 'Organisationsinhaber', admin: 'Administrator', analyst: 'Analyst', viewer: 'Betrachter' },
  },
  fr: {
    description: 'Gérez votre compte, votre langue et l’accès à vos données.',
    visibility: 'Visibilité des données', role: 'Rôle du compte', download: 'Télécharger mes données',
    organizationNotice: 'La liste des clients n’est pas publique. Seuls les membres autorisés de votre organisation peuvent la consulter ; les comptes clients accèdent uniquement à leurs propres données.',
    clientNotice: 'Vous pouvez uniquement accéder aux données du client qui vous est associé. Les autres clients de l’organisation ne sont pas affichés.',
    roles: { owner: 'Propriétaire de l’organisation', admin: 'Administrateur', analyst: 'Analyste', viewer: 'Lecteur' },
  },
  it: {
    description: 'Gestisci il tuo account, la lingua e l’accesso ai tuoi dati.',
    visibility: 'Visibilità dei dati', role: 'Ruolo dell’account', download: 'Scarica i miei dati',
    organizationNotice: 'L’elenco clienti non è pubblico. Solo i membri autorizzati della tua organizzazione possono visualizzarlo; gli account cliente accedono solo ai propri dati.',
    clientNotice: 'Puoi accedere solo ai dati del cliente associato a te. Gli altri clienti dell’organizzazione non vengono mostrati.',
    roles: { owner: 'Titolare dell’organizzazione', admin: 'Amministratore', analyst: 'Analista', viewer: 'Lettore' },
  },
  es: {
    description: 'Gestiona tu cuenta, el idioma y el acceso a tus datos.',
    visibility: 'Visibilidad de los datos', role: 'Rol de la cuenta', download: 'Descargar mis datos',
    organizationNotice: 'La lista de clientes no es pública. Solo los miembros autorizados de tu organización pueden verla; las cuentas de cliente solo acceden a sus propios datos.',
    clientNotice: 'Solo puedes acceder a los datos del cliente vinculado a ti. No se muestran los demás clientes de la organización.',
    roles: { owner: 'Propietario de la organización', admin: 'Administrador', analyst: 'Analista', viewer: 'Lector' },
  },
  pt: {
    description: 'Gira a sua conta, o idioma e o acesso aos seus dados.',
    visibility: 'Visibilidade dos dados', role: 'Função da conta', download: 'Descarregar os meus dados',
    organizationNotice: 'A lista de clientes não é pública. Apenas os membros autorizados da sua organização a podem consultar; as contas de cliente apenas acedem aos seus próprios dados.',
    clientNotice: 'Só pode aceder aos dados do cliente que lhe está associado. Os outros clientes da organização não são apresentados.',
    roles: { owner: 'Proprietário da organização', admin: 'Administrador', analyst: 'Analista', viewer: 'Leitor' },
  },
};

export function getSettingsCopy(locale: string) {
  return Object.hasOwn(settingsCopy, locale) ? settingsCopy[locale as keyof typeof settingsCopy] : settingsCopy.en;
}
