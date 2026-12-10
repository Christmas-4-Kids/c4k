// Script to uncheck all volunteers
const { initializeApp } = require('firebase-admin/app')
const { getFirestore } = require('firebase-admin/firestore')

// Initialize with project ID for local script execution
initializeApp({
  projectId: 'c4k-events'
})
const db = getFirestore()

async function uncheckAll() {
  console.log('Unchecking all volunteers...')
  
  const snapshot = await db.collection('volunteers').where('volunteerYear', '==', '2024').get()
  
  console.log(`Found ${snapshot.size} volunteers to uncheck`)
  
  let unchecked = 0
  for (const doc of snapshot.docs) {
    await doc.ref.update({ checkedIn: false })
    unchecked++
    if (unchecked % 50 === 0) {
      console.log(`  ${unchecked}/${snapshot.size}...`)
    }
  }

  console.log(`✓ Unchecked ${unchecked} volunteers`)
  process.exit(0)
}

uncheckAll().catch((error) => {
  console.error('✗ Error:', error)
  process.exit(1)
})


