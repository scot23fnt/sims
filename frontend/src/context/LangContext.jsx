import { createContext, useState, useContext } from 'react';

export const LangContext = createContext();

const t = (en, rw, sw, fr) => ({ en, rw, sw, fr });

export const keys = {
  dashboard:      t('Dashboard',            'Imbonerahamwe',         'Dashibodi',              'Tableau de bord'),
  spareParts:     t('Spare Parts',          "Ibice by'Imodoka",      'Vipuri',                 'Pièces détachées'),
  stockIn:        t('Stock In',             'Ibyinjiye',             'Hisa Inayoingia',        'Entrée de stock'),
  stockOut:       t('Stock Out',            'Ibyasohowe',            'Hisa Inayotoka',         'Sortie de stock'),
  profile:        t('Profile',              'Umwirondoro',           'Wasifu',                 'Profil'),
  logout:         t('Logout',               'Sohoka',                'Toka',                   'Déconnexion'),
  system:         t('Inventory System',     "Sisitemu y'Ububiko",    'Mfumo wa Hesabu',        "Système d'inventaire"),
  welcomeBack:    t('Welcome back',         'Murakaza neza',         'Karibu tena',            'Bienvenue'),
  addPart:        t('+ Add Part',           '+ Ongeraho Igice',      '+ Ongeza Kipuri',        '+ Ajouter pièce'),
  close:          t('Close',               'Funga',                 'Funga',                  'Fermer'),
  totalParts:     t('Total Parts',          'Ibice Byose',           'Vipuri Vyote',           'Total pièces'),
  totalIn:        t('Stock In',             'Byinjiye',              'Hisa Iliyoingia',        'Entrées'),
  totalOut:       t('Stock Out',            'Byasohowe',             'Hisa Iliyotoka',         'Sorties'),
  lowStock:       t('Low Stock',            'Ibice bike',            'Hisa Chache',            'Stock faible'),
  totalValue:     t('Total Value',          'Agaciro Kose',          'Thamani Yote',           'Valeur totale'),
  inInventory:    t('items in inventory',   'ibice biri mu bubiko',  'vipuri vilivyopo',       'articles en stock'),
  totalRecords:   t('total records',        'ibyinjiye byose',       'rekodi zote',            'enregistrements'),
  needRestock:    t('need restock',         'bisaba kongererwa',     'zinahitaji kujazwa',     'à réapprovisionner'),
  inventoryWorth: t('inventory worth',      "agaciro k'ibice byose", 'thamani ya hesabu',      "valeur d'inventaire"),
  name:           t('Name',                 'Izina',                 'Jina',                   'Nom'),
  category:       t('Category',             'Icyiciro',              'Kategoria',              'Catégorie'),
  quantity:       t('Quantity',             'Umubare',               'Idadi',                  'Quantité'),
  unitPrice:      t('Unit Price',           "Igiciro cy'Kimwe",      'Bei ya Kitengo',         'Prix unitaire'),
  totalPrice:     t('Total Price',          'Igiciro Cyose',         'Bei Yote',               'Prix total'),
  actions:        t('Actions',              'Ibikorwa',              'Vitendo',                'Actions'),
  edit:           t('Edit',                 'Hindura',               'Hariri',                 'Modifier'),
  delete:         t('Delete',               'Siba',                  'Futa',                   'Supprimer'),
  cancel:         t('Cancel',               'Hagarika',              'Ghairi',                 'Annuler'),
  confirm:        t('Confirm Update',       'Emeza Hindura',         'Thibitisha Mabadiliko',  'Confirmer'),
  search:         t('Search parts...',      'Shakisha ibice...',     'Tafuta vipuri...',       'Rechercher...'),
  noPartsFound:   t('No parts match.',      "Nta bice bihuye.",      'Hakuna vipuri.',         'Aucune pièce trouvée.'),
  noParts:        t('No spare parts yet.',  'Nta bice bihari.',      'Hakuna vipuri bado.',    'Aucune pièce encore.'),
  newTotal:       t('New Total',            'Igiciro Gishya',        'Jumla Mpya',             'Nouveau total'),
  partName:       t('Part Name',            "Izina ry'Igice",        'Jina la Kipuri',         'Nom de la pièce'),
  deletedPart:    t('Deleted part',         'Igice cyasibwe',        'Kipuri kilichofutwa',    'Pièce supprimée'),
  addNewPart:     t('Add New Spare Part',   'Ongeraho Igice Gishya', 'Ongeza Kipuri Kipya',   'Ajouter une pièce'),
  addPartBtn:     t('+ Add Part',           '+ Ongeraho Igice',      '+ Ongeza Kipuri',        '+ Ajouter'),
  adding:         t('Adding...',            'Kongeraho...',          'Inaongeza...',           'Ajout...'),
  partAdded:      t('Part added!',          'Igice cyongewe neza!',  'Kipuri kimeongezwa!',    'Pièce ajoutée!'),
  failedAdd:      t('Failed to add.',       'Byanze kongeraho.',     'Imeshindwa kuongeza.',   'Échec ajout.'),
  totalPreview:   t('Total',                'Igiciro Cyose',         'Jumla',                  'Total'),
  egBrakePad:     t('e.g. Brake Pad',       'urugero: Brake Pad',    'mfano: Brake Pad',       'ex: Plaquette'),
  egVehicle:      t('e.g. Vehicle Parts',   "urugero: Ibice",        'mfano: Vipuri',          'ex: Pièces auto'),
  stockInTitle:   t('Stock In',             'Ibyinjiye',             'Hisa Inayoingia',        'Entrée stock'),
  stockInSub:     t('Add stock',            'Ongeraho ibice',        'Ongeza hisa',            'Ajouter stock'),
  addStockIn:     t('Add Stock In',         'Ongeraho Ibice',        'Ongeza Hisa',            'Ajouter entrée'),
  selectPart:     t('Select Part',          'Hitamo Igice',          'Chagua Kipuri',          'Choisir pièce'),
  selectPartOpt:  t('-- Select --',         '-- Hitamo --',          '-- Chagua --',           '-- Choisir --'),
  qtyToAdd:       t('Quantity to Add',      'Umubare Wonjereraho',   'Idadi ya Kuongeza',      'Quantité à ajouter'),
  addStockBtn:    t('+ Add Stock',          '+ Injiza Ibice',        '+ Ongeza Hisa',          '+ Ajouter stock'),
  stockAdded:     t('Stock added!',         'Ibice byinjiye neza!',  'Hisa imeongezwa!',       'Stock ajouté!'),
  failedStock:    t('Failed.',              'Byanze.',               'Imeshindwa.',            'Échec.'),
  history:        t('Stock In History',     "Amateka y'Ibyinjiye",   'Historia ya Hisa',       'Historique entrées'),
  qtyAdded:       t('Qty Added',            'Umubare Winjiye',       'Idadi Iliyoongezwa',     'Qté ajoutée'),
  date:           t('Date',                 'Itariki',               'Tarehe',                 'Date'),
  noRecords:      t('No records yet.',      "Nta makuru arahari.",   'Hakuna rekodi bado.',    'Aucun enregistrement.'),
  current:        t('Current',              'Ubu',                   'Sasa',                   'Actuel'),
  print:          t('Print',                'Sohora',                'Chapisha',               'Imprimer'),
  stockOutTitle:  t('Stock Out',            'Ibyasohowe',            'Hisa Inayotoka',         'Sortie stock'),
  stockOutSub:    t('Remove stock',         'Sohora ibice',          'Toa hisa',               'Retirer stock'),
  removeStock:    t('Remove Stock',         'Sohora Ibice',          'Toa Hisa',               'Retirer stock'),
  qtyToRemove:    t('Quantity to Remove',   'Umubare Wosohorwa',     'Idadi ya Kutoa',         'Quantité à retirer'),
  removeBtn:      t('Remove Stock',         'Sohora Ibice',          'Toa Hisa',               'Retirer'),
  stockRemoved:   t('Stock removed!',       'Ibice byasohowe neza!', 'Hisa imetolewa!',        'Stock retiré!'),
  failedRemove:   t('Failed.',              'Byanze.',               'Imeshindwa.',            'Échec.'),
  outHistory:     t('Stock Out History',    "Amateka y'Ibyasohowe",  'Historia ya Kutoa',      'Historique sorties'),
  qtyRemoved:     t('Qty Removed',          'Umubare Wasohowe',      'Idadi Iliyotolewa',      'Qté retirée'),
  noOutRecords:   t('No records yet.',      "Nta makuru arahari.",   'Hakuna rekodi bado.',    'Aucun enregistrement.'),
  grandTotal:     t('Grand Total',          'Igiciro Cyose',         'Jumla Kuu',              'Total général'),
  available:      t('Available',            'Bihari',                'Inapatikana',            'Disponible'),
  profileTitle:   t('Profile',              'Umwirondoro',           'Wasifu',                 'Profil'),
  profileSub:     t('Your account info',    "Amakuru y'konti yawe",  'Taarifa za akaunti',     'Infos du compte'),
  fullName:       t('Full Name',            'Amazina Yuzuye',        'Jina Kamili',            'Nom complet'),
  email:          t('Email',                'Imeyili',               'Barua pepe',             'E-mail'),
  role:           t('Role',                 'Uruhare',               'Jukumu',                 'Rôle'),
  joinedOn:       t('Joined on',            'Yinjiye ku wa',         'Alijiunga',              'Inscrit le'),
  changePassword: t('Change Password',      'Hindura Ijambo Banga',  'Badilisha Nenosiri',     'Changer mot de passe'),
  currentPw:      t('Current Password',     'Ijambo Banga rya Kera', 'Nenosiri la Sasa',       'Mot de passe actuel'),
  newPw:          t('New Password',         'Ijambo Banga Rishya',   'Nenosiri Jipya',         'Nouveau mot de passe'),
  confirmPw:      t('Confirm Password',     'Emeza Ijambo Banga',    'Thibitisha Nenosiri',    'Confirmer mot de passe'),
  confirmChange:  t('Confirm Change',       'Emeza Hindura',         'Thibitisha Mabadiliko',  'Confirmer'),
  logoutBtn:      t('Sign Out',             'Sohoka mu Konti',       'Toka kwenye Akaunti',    'Se déconnecter'),
  uploadPhoto:    t('Change Photo',         'Hindura Ifoto',         'Badilisha Picha',        'Changer photo'),
  removePhoto:    t('Remove',               'Siba',                  'Ondoa',                  'Supprimer'),
  admin:          t('Admin',                'Umuyobozi',             'Msimamizi',              'Administrateur'),
  user:           t('User',                 'Umukozi',               'Mtumiaji',               'Utilisateur'),
  pwChanged:      t('Password changed!',    'Ijambo banga ryahinduwe neza!', 'Nenosiri limebadilishwa!', 'Mot de passe modifié!'),
  pwMismatch:     t('Passwords do not match', 'Amagambo banga ntahuye', 'Manenosiri hayalingani', 'Mots de passe différents'),
  pwTooShort:     t('Min 6 characters',     'Nibura inyuguti 6',     'Angalau herufi 6',       'Min 6 caractères'),
  pwWrong:        t('Wrong current password', 'Ijambo banga rya kera ntiryo', 'Nenosiri la sasa si sahihi', 'Mot de passe incorrect'),
  lowStockAlert:  t('Low stock warning!',   'Ibice bike mu bubiko!', 'Onyo: Hisa chache!',     'Alerte stock faible!'),
  addStockLink:   t('Add Stock',            'Injiza Ibice',          'Ongeza Hisa',            'Ajouter stock'),
  remaining:      t('remaining',            'bisigaye',              'zilizobaki',             'restants'),
  recentActivity: t('Recent Activity',      'Ibikorwa Biheruka',     'Shughuli za Hivi Karibuni', 'Activité récente'),
  noActivity:     t('No recent activity.',  'Nta bikorwa biheruka.', 'Hakuna shughuli.',       'Aucune activité.'),
  waiting:        t('Loading...',           'Gutegereza...',         'Inapakia...',            'Chargement...'),
};

export const useLang = () => useContext(LangContext);

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'rw');

  const switchLang = (l) => {
    setLang(l);
    localStorage.setItem('lang', l);
  };

  // Build translation object for current lang
  const tr = Object.fromEntries(
    Object.entries(keys).map(([key, val]) => [key, val[lang]])
  );

  return (
    <LangContext.Provider value={{ lang, switchLang, t: tr }}>
      {children}
    </LangContext.Provider>
  );
};
