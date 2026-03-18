/* GET /badges */

const express = require('express');
const db      = require('../db');

const BADGE_DEFS = [
  { id:'b1',  name:'Ilk Adim',             emoji:'hedef',  desc:'Ilk hedefinizi olusturdunuz'              },
  { id:'b2',  name:'Hedef Avcisi',          emoji:'roket',  desc:'5 hedef olusturdunuz'                     },
  { id:'b3',  name:'Hedef Ustasi',          emoji:'yildiz', desc:'10 hedef olusturdunuz'                    },
  { id:'b4',  name:'Hedef Imparatorlugu',   emoji:'zafer',  desc:'20 hedef olusturdunuz'                    },
  { id:'b5',  name:'Mega Planlayici',       emoji:'roket',  desc:'50 hedef olusturdunuz'                    },
  { id:'b6',  name:'Basari',               emoji:'tik',    desc:'Ilk hedefinizi tamamladiniz'              },
  { id:'b7',  name:'Kararli',              emoji:'guc',    desc:'5 hedef tamamladiniz'                     },
  { id:'b8',  name:'Efsane',               emoji:'zafer',  desc:'10 hedef tamamladiniz'                    },
  { id:'b9',  name:'Zafer Savascisi',      emoji:'kalkan', desc:'20 hedef tamamladiniz'                    },
  { id:'b10', name:'Yari Yuzyil',          emoji:'yildiz', desc:'50 hedef tamamladiniz'                    },
  { id:'b11', name:'100 Zafer',            emoji:'ates',   desc:'100 hedef tamamladiniz'                   },
  { id:'b12', name:'Organizator',          emoji:'evrak',  desc:'Ilk kategorinizi olusturdunuz'            },
  { id:'b13', name:'Sistem Yapici',        emoji:'grafik', desc:'5 kategori olusturdunuz'                  },
  { id:'b14', name:'Kategori Uzmani',      emoji:'beyin',  desc:'10 kategori olusturdunuz'                 },
  { id:'b15', name:'Duzenlı',             emoji:'ates',   desc:'3 hedefi ayni gunde tamamladiniz'         },
  { id:'b16', name:'Haftalik Kral',        emoji:'zafer',  desc:'7 hedef tamamladiniz'                     },
  { id:'b17', name:'Aylik Devler',         emoji:'kalkan', desc:'30 hedef tamamladiniz'                    },
  { id:'b18', name:'Mukemmeliyetci',       emoji:'yildiz', desc:'Bir kategorinin tumunu tamamladiniz'      },
  { id:'b19', name:'Kusursuzluk Ustasi',   emoji:'fikir',  desc:'3 kategorinin tumunu tamamladiniz'        },
  { id:'b20', name:'Hiz Canavari',         emoji:'roket',  desc:'5 hedefi 1 gunde tamamladiniz'            },
  { id:'b21', name:'Geri Donus',           emoji:'tik',    desc:'Bekleyen hedefi tamamladiniz'             },
  { id:'b22', name:'Erken Kus',            emoji:'gunes',  desc:'Bitis tarihinden once tamamladiniz'       },
  { id:'b23', name:'Azimli',              emoji:'guc',    desc:'15 hedef tamamladiniz'                    },
  { id:'b24', name:'Vizyon Sahibi',        emoji:'dunya',  desc:'30 hedef olusturdunuz'                    },
  { id:'b25', name:'Planlama Gurusu',      emoji:'takvim', desc:'5 farkli kategoride hedef'               },
  { id:'b26', name:'Ilk Haftam',          emoji:'takvim', desc:'Ilk gun hedef tamamladiniz'               },
  { id:'b27', name:'Motivasyon Bombasi',   emoji:'ates',   desc:'Ayni gunde 3 hedef eklediniz'             },
  { id:'b28', name:'Super Kahraman',       emoji:'kalkan', desc:'25 hedef tamamladiniz'                    },
  { id:'b29', name:'Efsanevi Kosucu',      emoji:'koscu',  desc:'Yuzde 75 basari oranina ulastiniz'        },
  { id:'b30', name:'OptiMind Ustasi',      emoji:'beyin',  desc:'Her kategoride en az 1 hedef tamamladiniz'},
];

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const uid = req.userId;

    const [[s]] = await db.query(
      `SELECT
        COUNT(*) AS total,
        SUM(status = 'completed') AS done
       FROM goals WHERE user_id = ?`, [uid]
    );

    const [[cats]] = await db.query(
      'SELECT COUNT(*) AS cnt FROM categories WHERE user_id = ?', [uid]
    );

    const [[todayDone]] = await db.query(
      `SELECT COUNT(*) AS cnt FROM goals
       WHERE user_id = ? AND status = 'completed'
         AND DATE(completed_at) = CURDATE()`, [uid]
    );

    const [[todayAdd]] = await db.query(
      `SELECT COUNT(*) AS cnt FROM goals
       WHERE user_id = ? AND DATE(created_at) = CURDATE()`, [uid]
    );

    const [[uniqueCats]] = await db.query(
      `SELECT COUNT(DISTINCT category_id) AS cnt FROM goals
       WHERE user_id = ? AND category_id IS NOT NULL`, [uid]
    );

    const [[earlyGoal]] = await db.query(
      `SELECT COUNT(*) AS cnt FROM goals
       WHERE user_id = ? AND completed_early = 1`, [uid]
    );

    const [[abandonedGoal]] = await db.query(
      `SELECT COUNT(*) AS cnt FROM goals
       WHERE user_id = ? AND was_abandoned = 1 AND status = 'completed'`, [uid]
    );

    // Kategori tamamlama - kac kategori tamamen bitti?
    const [allCats] = await db.query(
      'SELECT id FROM categories WHERE user_id = ?', [uid]
    );
    let catComplete = 0;
    for (const c of allCats) {
      const [[cg]] = await db.query(
        `SELECT COUNT(*) AS total, SUM(status = 'completed') AS done
         FROM goals WHERE user_id = ? AND category_id = ?`, [uid, c.id]
      );
      if (cg.total > 0 && cg.total === cg.done) catComplete++;
    }

    const total     = s.total || 0;
    const doneCount = s.done  || 0;
    const rate      = total > 0 ? doneCount / total : 0;
    const catCount  = cats.cnt || 0;

    const badgeMap = {
      b1: total >= 1,       b2: total >= 5,       b3: total >= 10,
      b4: total >= 20,      b5: total >= 50,
      b6: doneCount >= 1,   b7: doneCount >= 5,   b8: doneCount >= 10,
      b9: doneCount >= 20,  b10: doneCount >= 50,  b11: doneCount >= 100,
      b12: catCount >= 1,   b13: catCount >= 5,    b14: catCount >= 10,
      b15: todayDone.cnt >= 3, b16: doneCount >= 7, b17: doneCount >= 30,
      b18: catComplete >= 1, b19: catComplete >= 3,
      b20: todayDone.cnt >= 5,
      b21: abandonedGoal.cnt >= 1,
      b22: earlyGoal.cnt >= 1,
      b23: doneCount >= 15, b24: total >= 30,
      b25: uniqueCats.cnt >= 5,
      b26: doneCount >= 1,  b27: todayAdd.cnt >= 3,
      b28: doneCount >= 25, b29: rate >= 0.75,
      b30: catCount > 0 && catComplete === catCount,
    };

    const badges = BADGE_DEFS.map(b => ({ ...b, earned: !!badgeMap[b.id] }));
    res.json({ total: badges.length, earned: badges.filter(b => b.earned).length, badges });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
