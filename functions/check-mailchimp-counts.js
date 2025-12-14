/**
 * Check Mailchimp List Counts
 * 
 * This script checks the member count for each 2025 Mailchimp list
 */

const mailchimp = require("@mailchimp/mailchimp_marketing")

// Load config from .runtimeconfig.json
const config = require('./.runtimeconfig.json')

mailchimp.setConfig({
  apiKey: config.mailchimp.key,
  server: config.mailchimp.server,
})

async function checkListCounts() {
  console.log('📊 Checking Mailchimp List Counts\n')

  const lists = [
    { name: 'All Day Chaperones', id: config.mailchimp.alldaychaperoneslistid },
    { name: 'Evening Chaperones', id: config.mailchimp.eveningchaperoneslistid },
    { name: 'Lebanon Chaperones', id: config.mailchimp.lebanonchaperoneslistid },
    { name: 'Sunday Chaperones', id: config.mailchimp.sundaychaperoneslistid },
    { name: 'Drivers', id: config.mailchimp.driverslistid },
  ]

  let totalCount = 0

  for (const list of lists) {
    try {
      const response = await mailchimp.lists.getListMembersInfo(list.id, { count: 1 })
      console.log(`✓ ${list.name.padEnd(25)} ${response.total_items} members (ID: ${list.id})`)
      totalCount += response.total_items
    } catch (error) {
      console.log(`✗ ${list.name.padEnd(25)} ERROR: ${error.message}`)
    }
  }

  console.log(`\n📈 Total: ${totalCount} volunteers across all lists`)
}

// Run the script
checkListCounts()
  .then(() => {
    console.log('\n✓ Check complete')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\n❌ Script failed:', error)
    process.exit(1)
  })

