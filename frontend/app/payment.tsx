import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Button, Alert } from "react-native";
import GlobalColours from "../styles/colours";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

type PlanType = 'Free' | 'Monthly' | 'Yearly';

export default function Payment() {
    const navigation = useNavigation();
    const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(null);

    const handlePayment = () => {
        if (!selectedPlan) {
            Alert.alert('Please select a plan');
            return;
        }
        
        if (selectedPlan === 'Free') {
            Alert.alert('Free plan selected', 'You already have access to the free features');
            return;
        }

        // Process payment logic would go here
        Alert.alert('Payment Processing', `You've selected the ${selectedPlan} plan`);
        
        // In a real app, you would navigate to a payment processing screen
        // navigation.navigate('PaymentProcessing', { plan: selectedPlan });
    };

    const planDetails = {
        Free: ['• 5 scans per month'],
        Monthly: ['• Unlimited number of scans', '• $10 per month'],
        Yearly: ['• Unlimited number of scans', '• $8 per month (charged annually)', '• 20% discount']
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
                <MaterialIcons 
                    name="arrow-back-ios-new" 
                    size={30} 
                    color={GlobalColours.darkGreen} 
                    style={styles.backButton} 
                />
            </TouchableOpacity>

            <View style={styles.header}>
                <Text style={styles.headingText}>Subscription Plans</Text>
            </View>

            <View style={styles.paymentPlans}>
                {(Object.keys(planDetails) as PlanType[]).map((plan) => (
                    <TouchableOpacity
                        key={plan}
                        style={[
                            styles.plans,
                            selectedPlan === plan && styles.selectedPlan
                        ]}
                        onPress={() => setSelectedPlan(plan)}
                    >
                        <Text style={styles.sectionHeader}>{plan}</Text>
                        {planDetails[plan].map((feature, index) => (
                            <Text key={index} style={styles.contentText}>{feature}</Text>
                        ))}
                        {selectedPlan === plan && (
                            <MaterialIcons 
                                name="check-circle" 
                                size={24} 
                                color={GlobalColours.beige} 
                                style={styles.checkIcon} 
                            />
                        )}
                    </TouchableOpacity>
                ))}
            </View>

            <Button 
                title={selectedPlan ? `Pay for ${selectedPlan}` : 'Select a Plan'} 
                onPress={handlePayment}
                color={GlobalColours.darkGreen}
                disabled={!selectedPlan || selectedPlan === 'Free'}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15, 
        backgroundColor: GlobalColours.lightGreen,
    },
    header: {
        width: '90%',
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 0,
        marginBottom: 10,
        justifyContent: 'center',
    },
    headingText: {
        textAlign: 'center',
        fontSize: 30,
        color: GlobalColours.darkGreen,
    },
    backButton: {
        position: 'absolute',
        top: 7,
    },
    paymentPlans: {
        flexDirection: 'column',
        width: '90%',
        justifyContent: 'center',
        flex: 1,
        alignSelf: 'center',
        gap: 20,
        marginTop: 10,
    },
    plans: {
        backgroundColor: GlobalColours.darkGreen,
        alignItems: 'center',
        flex: 1,
        borderRadius: 16,
        padding: 20,
        position: 'relative',
    },
    selectedPlan: {
        borderWidth: 2,
        borderColor: GlobalColours.beige,
    },
    sectionHeader: {
        marginTop: 10,
        marginBottom: 5,
        color: GlobalColours.beige,
        fontSize: 24,
        fontWeight: 'bold',
    },
    contentText: {
        fontSize: 16,
        width: '85%',
        textAlign: 'left',
        color: GlobalColours.beige,
        marginVertical: 2,
    },
    checkIcon: {
        position: 'absolute',
        right: 15,
        top: 15,
    },
});