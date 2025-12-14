import React, { useEffect, useState } from "react"
import { collection, onSnapshot, orderBy, query } from "firebase/firestore"
import { db } from "../services/firestore.service"

export interface EmergencyContact {
  id: string
  name: string
  title: string
  phoneNumber: string
  order: number
  active: boolean
}

type EmergencyContactsContext = {
  emergencyContacts: EmergencyContact[]
}

const EmergencyContactsContext = React.createContext<EmergencyContactsContext>({
  emergencyContacts: [],
})

export default function EmergencyContactsProvider({ children }: { children: any }) {
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([])

  useEffect(() => {
    const unsub = onSnapshot(
      query(collection(db, "emergencyContacts"), orderBy("order")), 
      (querySnapshot) => {
        const tempContacts: EmergencyContact[] = []
        querySnapshot.forEach((doc) => {
          const data = doc.data()
          if (data.active !== false) { // Only show active contacts
            tempContacts.push({
              id: doc.id,
              name: data.name,
              title: data.title,
              phoneNumber: data.phoneNumber,
              order: data.order,
              active: data.active ?? true,
            })
          }
        })
        setEmergencyContacts(tempContacts)
      }
    )
    return () => {
      unsub()
    }
  }, [])

  return (
    <EmergencyContactsContext.Provider
      value={{
        emergencyContacts,
      }}
    >
      {children}
    </EmergencyContactsContext.Provider>
  )
}

export const useEmergencyContacts = () => {
  const context = React.useContext(EmergencyContactsContext)
  if (context === undefined) {
    throw new Error("useEmergencyContacts must be used inside an EmergencyContactsProvider")
  }
  return context
}

