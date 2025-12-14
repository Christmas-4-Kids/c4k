/**
 * Volunteer Type Utilities
 * 
 * Handles both legacy format (2024_ALL_DAY_CHAPERONE) and new format (ALL_DAY_CHAPERONE)
 * to maintain backwards compatibility
 */

export enum VolunteerType {
  ADMIN = 'ADMIN',
  ALL_DAY_CHAPERONE = 'ALL_DAY_CHAPERONE',
  EVENING_CHAPERONE = 'EVENING_CHAPERONE',
  LEBANON_CHAPERONE = 'LEBANON_CHAPERONE',
  SUNDAY_CHAPERONE = 'SUNDAY_CHAPERONE',
  DRIVER = 'DRIVER',
  INVALID = 'INVALID',
}

/**
 * Parses a volunteer type string, stripping year prefix if present
 * @param volunteerType - e.g. "2024_ALL_DAY_CHAPERONE" or "ALL_DAY_CHAPERONE"
 * @returns VolunteerType enum value
 */
export function parseVolunteerType(volunteerType: string): VolunteerType {
  if (!volunteerType) {
    return VolunteerType.INVALID
  }

  // Strip year prefix if present (e.g. "2024_" or "2025_")
  const typeWithoutYear = volunteerType.replace(/^\d{4}_/, '')
  
  // Map to enum
  switch (typeWithoutYear) {
    case 'ADMIN':
      return VolunteerType.ADMIN
    case 'ALL_DAY_CHAPERONE':
      return VolunteerType.ALL_DAY_CHAPERONE
    case 'EVENING_CHAPERONE':
      return VolunteerType.EVENING_CHAPERONE
    case 'LEBANON_CHAPERONE':
      return VolunteerType.LEBANON_CHAPERONE
    case 'SUNDAY_CHAPERONE':
      return VolunteerType.SUNDAY_CHAPERONE
    case 'DRIVER':
      return VolunteerType.DRIVER
    default:
      return VolunteerType.INVALID
  }
}

/**
 * Gets display name for a volunteer type
 * @param volunteerType - Raw volunteer type string from database
 * @returns Human-readable display name
 */
export function getVolunteerTypeDisplayName(volunteerType: string): string {
  const type = parseVolunteerType(volunteerType)
  
  switch (type) {
    case VolunteerType.ADMIN:
      return 'Organizer'
    case VolunteerType.ALL_DAY_CHAPERONE:
      return 'All Day Chaperone'
    case VolunteerType.EVENING_CHAPERONE:
      return 'Evening Chaperone'
    case VolunteerType.LEBANON_CHAPERONE:
      return 'Lebanon Chaperone'
    case VolunteerType.SUNDAY_CHAPERONE:
      return 'Sunday Chaperone'
    case VolunteerType.DRIVER:
      return 'Driver'
    default:
      return 'Unknown'
  }
}

/**
 * Gets simplified role name for a volunteer type (for Account screen)
 * @param volunteerType - Raw volunteer type string from database
 * @returns Simplified role name
 */
export function getVolunteerRole(volunteerType: string): string {
  const type = parseVolunteerType(volunteerType)
  
  switch (type) {
    case VolunteerType.ADMIN:
      return 'Organizer'
    case VolunteerType.ALL_DAY_CHAPERONE:
    case VolunteerType.EVENING_CHAPERONE:
    case VolunteerType.LEBANON_CHAPERONE:
    case VolunteerType.SUNDAY_CHAPERONE:
      return 'Chaperone'
    case VolunteerType.DRIVER:
      return 'Driver'
    default:
      return 'Unknown'
  }
}

/**
 * Creates filter string for querying/filtering volunteers
 * Supports both legacy and new formats
 * @param type - VolunteerType enum value
 * @param year - Year string (e.g. "2024", "2025")
 * @returns Array of possible volunteer type strings to match
 */
export function getVolunteerTypeFilterStrings(type: VolunteerType, year: string = '2024'): string[] {
  // Return both formats for backwards compatibility
  return [
    `${year}_${type}`,  // Legacy format: "2024_ALL_DAY_CHAPERONE"
    type,               // New format: "ALL_DAY_CHAPERONE"
  ]
}

/**
 * Checks if a volunteer type matches a given type (works with both formats)
 * @param volunteerType - Raw volunteer type string from database
 * @param targetType - VolunteerType to check against
 * @returns true if types match
 */
export function isVolunteerType(volunteerType: string, targetType: VolunteerType): boolean {
  return parseVolunteerType(volunteerType) === targetType
}

