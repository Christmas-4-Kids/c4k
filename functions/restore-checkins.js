// Script to restore check-in statuses from logs
const { initializeApp } = require('firebase-admin/app')
const { getFirestore } = require('firebase-admin/firestore')

// Initialize with project ID for local script execution
initializeApp({
  projectId: 'c4k-events'
})
const db = getFirestore()

// Volunteer IDs that were checked in (from logs)
const checkedInVolunteers = [
  'cfb1c416e91e14b985870a444fa1fcde',
  '1f67343db4fd5fcd8a2b1af7fb54fd18',
  'e44b0223dcad3e7a883c090612006118',
  'b04a90723438adb9e20d964f4edfc279',
  '35d3ad7c3b10e3a7257e959b16965583',
  '0c55052e6cd91aa6bf44413cab4e596d',
  'f288d2ea48fd70a25f688679aac52bf5',
  'a0df7613b0d6c20fa0ce14fa21818150',
  'c232d23a06423fab12397659ca3e44b9',
  '19216df529e25789306a01b5b47cf562',
  'ba31bf5d65af6f88c2fece668b99ad04',
  '1995b5bf9541658978c49d2c4252f8c5',
  'a7e71cb126c53504f9cc49f3d4dcb7a1',
  '98a30d137432efc66b50e8a81b662821',
  '3e846dbfe6c560f48db27e5ef892f8e6',
  'a12192cba447d889c68771c9129bf444',
  '12d2317ba42eb540ee87d58c0e6029be',
  'd027a06b05d839a6acb81499319b7034',
  'e88f23347adf3a15f2df82a12c111400',
  '0acce8bacb89cb07ef2a2389d026ea5c',
  '37336224fe4f078199932757e176f21e',
  '7acf443cd22c8f87b09af076d8975f7a',
  '33ecffd861af11411904abf729288240',
  '2231dc4131676526ef1cee826410494d',
  'b29904d87b66fc84c8793dc247a9e1c7',
  '3f246be2c2b15cf05f007ffeacdd0818',
  'be360f53223980cd1268e474958f6104',
  'ac093ed45c63a835c6667506dd531d61',
  '922019feb6cab213e69ee4cc39fb0069',
  '9fdff813642a01a6d63881b4bf572903',
  '70ab7b95c60062b7097408cecb1b4831',
  'e3dccd6778933197e1b420a80ea34417',
  '7bb82b7454937adf0951d222c30192ce',
  'e1182e1fc0a1193829f9411668f51a3d',
  '3dc8c2d943c5c3210f5135b8f288fedf',
  '5a8ca5768018954f68e60c50bb01624b',
  '229045521b897718ff2a8fae68a62b73',
  'd6a80c455e5f8622ac35362a993473ee',
  'a72b70fce08171c42907041e6a4827a3',
  'ac2bd7aa9777ff909b4b2645f7001d2d',
  '48d46a8fe6e7b2c6342e43c5334c8d21',
  'd78c5b5ad03aae5f235c921153b1b625',
  '54c04220391d04eb915ecfacd3701760',
  '6f3e6066177da2040c01433ce061ab46',
  '3fd9eddefdedcecb2f2bbc848d66681f',
  'b3799d7e6aa4c92ab20c3ed472bf2f4c',
  'b6a967f0a80a7be32dd25b735e3b437c',
  'b1bac036e221df937cf94de0114b1c9a',
  '2a622a2e85c1d49b2f350f1d9da3c676',
  '375f1d2072aae28abd48ec9bf8eec970',
  'a16b90219c9b3e2a5effbae55ecf5839',
  'b975cd14dfd5ee778e0310c02c49dc7a',
  '65564bb2a174f36d8e667fbb2c4680a2',
  'c72876b5a2654e569c3e79d3a225055e',
  '34acbfe5e7290cff537607b7d865e3cf',
  '504526fadf360b7cbdfbe6556e1c926e',
  '88b0276e36b3ce48c01e721f5f958dee',
  'c2568a2de00d3c0fbab198101d504fe1',
  '15e8d2e9fbe2b0e720e00ac45bab4074',
  'aae7f1ae1b320f2ac71a326425369df4',
  '83c0b55a4e7555bff76985745f1e2992',
  'ae9722d72fa54523596264883ced9ac5',
  '2371b2d3404f518aaadd164817d41e1a',
  '77e3c5d41d7adad3b9c49d934731bcda',
  '4b5c3f979501a862126e0df8fb65f48c',
  '99767867701533d46c244f3e216ce4ce',
  '5d1a7b8dbb3ae3c65f99bff066f89f37',
  '9f309091e57e38112e53147706e43df2',
  '571b111fb9dd691255a476c482a9e197',
  '4006f3c7e6503672cdaf05e7f4b01684',
  '0f3022f7d59200785a937deac02328b8',
  'a46425d95da79c05d49bde6c95917877',
  '558f6074b0940ef4b484acaeb8f792cb',
  'e7cf889d676ba21005d0d6eb48f97c3f',
  '8d9d821462f36eb0fd425c1f9591cc7c',
  'e02bb57c67a39e42866af1e25722f3c5',
  'ab13f19a3218fc2b93f75427c166b199',
  'cdee20e98aa49b2ba579727dda021b2a',
  '158dff86ade99f7c5967c3438f0816ed',
  'fcec9601cb7faefb8fdd7a56269a5d26',
  'bd900cc054d611f1279e885d4981bbdc',
  '8e89520fd44829d13ab16af0e31c7211',
  '0cc7e19474510e3a1fdf88acb322ebbd',
  '7f327e09a8c156efefd3cef6dd5cf86a',
  '9749ae30634e4740289cec2b217fc99a',
  '6f548fde0fe73f0021dc6aa518cb5cdb',
  'b86b03e2d3c03a8df218b81401e5cb30',
  'ad1c002109d211e27c60dbba3263ea56',
  '4a94a0b03b36532e523d4ad03d71a2b1',
  '76a02aaf4cbc11561b54c11958ffcd0e',
  'c66164e7f613f00f670df7e5642b8ff1',
  'd922620ad905f0ac041466950dc29124',
  'a63bc8b152cc7704ea7d5c1164f0e7b7',
  '5fd532827ccd02a5ecb7427abe7914ff',
  '4690f4ce0a7f782ca23406cbafca6ebb',
  '94eb451bce4a494104f2ceba6e81bcf9',
  'c4873c62cf8adc6d08d5d6a02737ed7f',
  '59800a7ca769187f23ff39be95ef57aa',
  '1f799fe52ee17f70508749bc89d2ee00',
  '8eb22801ee01ba1d9e0e564af2c4f76d',
  '06d423af11da71e9623159e61e1cec99',
  'da7a13f2b3c1f17f54315804e47db1f1',
  'a21655b0f685acf7db5ca0f7feac1a88',
  '8495977053738b31c99ea53c6536db83',
  'bcf8040723a51f1559574b47f84778e2',
  '7cf83ead9204b0830d7dc68e653aa678',
  '355aeb7b80d9396b27598fe2c0d1d76e',
  '87c6d40f807d4700433cee1f3a92258d',
  '4ac379119acb2fdbc59e9cf68d1b6332',
  '16d6254b8b0e867e574dc71c5ff7384f',
  '86c0b25128a688b33233f38e5d2614bc',
  '8799220f55e71d380cd70dcb34b40cb6',
  '0315a56144f880e42f793b03c44c5a33',
  '6e916cd4639c365ca8cf22cad0c8e82f',
  '79da4db892975eb3b118a22ca96e3b7a',
  '2762cfa5d6f5e9426a9fb30770313b73',
  '976f04cff388b8a7234cb26fb35fae09',
  'b3e3e840a7f3967a1629f7424b06ed2d',
  'ef1ad95f8f1e50509585cc34a8342ca4',
  '1aed952dbb57bb8c1d017b2afa1399fa',
  'bdeb90d14019a96220280256e7a5373f',
  '7c534445502ba1ecf0ec304509f3a105',
  '9def666bec251f74d6e36175a1080666',
  '7bfea2d84505b00ddfcfd844d03f438b',
  '5e102941acf67386458e83801ad3714a',
  '0071290ad54b0507a356f19aa0b2bbe3',
  'ac7673b94f8f0a99d868cccdbd3905c9',
  'a0ceaef869d1483af5199039990b8379',
  'eeaccc78ee8a1396a3170539f232ad89',
  '920ea8f666eff19dcb4446f69759c07f',
  '1b551a487233e4ea85e446fd8f928773',
  '6148b27be35cf7201cfc5fe0326c8f5e',
  '1c8ced29be827561c0ffba4397bf97f9'
]

async function restoreCheckIns() {
  console.log(`Restoring check-in status for ${checkedInVolunteers.length} volunteers...`)

  for (const volunteerId of checkedInVolunteers) {
    try {
      await db.collection('volunteers').doc(volunteerId).update({
        checkedIn: true
      })
      console.log(`✓ Restored check-in for ${volunteerId}`)
    } catch (error) {
      console.error(`✗ Failed to restore ${volunteerId}:`, error.message)
    }
  }

  console.log('\nDone! Check-ins restored.')
  process.exit(0)
}

restoreCheckIns().catch(console.error);

