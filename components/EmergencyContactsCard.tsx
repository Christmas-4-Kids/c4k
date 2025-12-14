import React from "react"
import { View, Text, Linking, ScrollView } from "react-native"
import { Card } from "./Card"
import { useStyles } from "../context/styles.context"
import { FontAwesome5 } from "@expo/vector-icons"
import { C4kText } from "./C4kText"
import { useEmergencyContacts } from "../context/emergencyContacts.context"

export const EmergencyContactsCard = () => {
  const { styles } = useStyles()
  const { emergencyContacts } = useEmergencyContacts()

  return (
    <Card overrideStyles={styles.emergencyContactsCard}>
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.emergencyContactsHeader}>
          <C4kText
            style={{
              fontSize: 25,
              color: "#FFF",
              fontFamily: "Fregata-Sans",
              lineHeight: 15,
              textAlign: "center",
              width: "70%",
              paddingTop: 10,
              flexWrap: "wrap",
            }}
          >
            emergency contacts
          </C4kText>
        </View>
        <View style={styles.emergencyContactsCardBody}>
          {emergencyContacts.map((contact, index) => (
            <React.Fragment key={contact.id}>
              {index > 0 && <View style={styles.emergencyContactDivider}></View>}
              <View style={styles.emergencyContactRow}>
                <View style={styles.emergencyContact}>
                  <C4kText style={styles.emergencyContactNameText}>{contact.name}</C4kText>
                  <C4kText style={styles.emergencyContactTitleText}>{contact.title}</C4kText>
                </View>
                <FontAwesome5
                  name="phone-alt"
                  size={8}
                  color="#FFF"
                  style={{ backgroundColor: "#23A57F", borderRadius: 3, padding: 5, margin: 5 }}
                  onPress={() => Linking.openURL(`tel://${contact.phoneNumber}`)}
                />
              </View>
            </React.Fragment>
          ))}
        </View>
      </ScrollView>
    </Card>
  )
}
