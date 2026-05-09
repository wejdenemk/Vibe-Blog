require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./db');

const adminExists = db.prepare("SELECT id FROM users WHERE email = 'admin@blog.com'").get();
if (!adminExists) {
  db.prepare('INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)').run(
    'Admin',
    'admin@blog.com',
    bcrypt.hashSync('admin123', 10),
    'admin'
  );
  console.log('✅ Compte admin créé : admin@blog.com / admin123');
} else {
  console.log('ℹ️  Compte admin déjà existant');
}

const postCount = db.prepare('SELECT COUNT(*) as count FROM posts').get().count;
if (postCount === 0) {
  const adminId = db.prepare("SELECT id FROM users WHERE email = 'admin@blog.com'").get().id;
  const samplePosts = [
    {
      title: 'Bienvenue sur le Blog Angular',
      content: 'Ce blog a été créé avec Angular 17 et Node.js/Express.\n\nIl illustre les concepts fondamentaux d\'Angular : composants standalone, signals, routing, reactive forms, et HTTP Client.\n\nBonne lecture !',
      excerpt: 'Découvrez ce blog construit avec Angular 17 et Node.js/Express.',
      published: 1
    },
    {
      title: 'Introduction aux Signals Angular',
      content: 'Les Signals sont une nouvelle primitive réactive introduite dans Angular 16.\n\nIls permettent une gestion d\'état plus fine et performante. Un signal est une valeur qui notifie automatiquement ses consommateurs lorsqu\'elle change.\n\nExemple :\nconst count = signal(0);\nconst doubled = computed(() => count() * 2);\ncount.set(5); // doubled() vaut maintenant 10',
      excerpt: 'Découvrez les Signals Angular, la nouvelle façon de gérer l\'état réactif.',
      published: 1
    },
    {
      title: 'Composants Standalone Angular 17',
      content: 'Depuis Angular 14, les composants peuvent être déclarés comme standalone, sans avoir besoin d\'un NgModule.\n\nC\'est désormais le comportement par défaut dans Angular 17.\n\nAvantages :\n- Code plus simple et direct\n- Meilleur tree-shaking\n- Chargement lazy plus granulaire',
      excerpt: 'Les composants standalone simplifient la structure des applications Angular.',
      published: 1
    },
    {
      title: 'Article en brouillon',
      content: 'Cet article est en cours de rédaction et n\'est visible que par les admins.',
      excerpt: 'Article non publié, visible uniquement en admin.',
      published: 0
    }
  ];

  for (const post of samplePosts) {
    db.prepare(
      'INSERT INTO posts (title, content, excerpt, author_id, published) VALUES (?, ?, ?, ?, ?)'
    ).run(post.title, post.content, post.excerpt, adminId, post.published);
  }
  console.log('✅ 4 articles d\'exemple créés (dont 1 brouillon)');
}

console.log('\n🚀 Seed terminé. Lancez : npm run dev');
