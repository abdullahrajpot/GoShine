import { StyleSheet } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import { colors } from '../../../constants/Constants.js';

const styles = StyleSheet.create({
    pharmacyCard: {
        backgroundColor: "#ffffff",
        width: '100%',
        borderRadius: 5,
        paddingTop: 9,
        paddingLeft: '6%',
        paddingRight: '4%',
        paddingBottom: 14,
        marginTop: 10,
    },
    pharmacyDetailWrapper: {
        display: 'flex',
        flexDirection: 'row',
    },
    pharmacyImage: {
        borderRadius: 10,
        width: 102,
        height: 102,
    },
    contentWrapper: {
        marginLeft: '5%',
    },
    loadingContainer: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: {
        fontSize: RFValue(12),
        color: colors,
        fontWeight: '600',
        textAlign: 'left',
        width:"80%"
    },
    subTitle: {
        color: colors,
        fontSize: RFValue(11),
        fontWeight: '500',
        textAlign: 'left',
        marginTop: 3,
    },
    ratingWrapper: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
    },
    ratingTextArea: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 9,
    },
    ratingText: () => ({
        fontSize: RFValue(8),
        color: colors,
        fontWeight: '600',
    }),
    callButton: {
        display: 'flex',
        flexDirection: 'row',
        backgroundColor: colors,
        borderRadius: 58,
        paddingTop: 6,
        paddingBottom: 6,
        paddingLeft: '5%',
        paddingRight: '3%',
        marginTop: 12,
        width: '81%',

    },
    callbtntext: {
        color: "#ffffff",
        fontSize: RFValue(12),
        fontWeight: '700',
        textAlign: 'center',
        width: '80%'
    },
    locationWrapper: {
        width: '100%',
        height: 38,
        backgroundColor: "#dadadada",
        borderRadius: 5,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        marginTop: 14,
        paddingLeft: '3%',
        // paddingRight: '3%',
    },
    locationText: {
        fontSize: RFValue(10),
        color: "#000000",
        fontWeight: '500',
        // textAlign: 'center',
        width: 177,
        marginLeft:"4%"
    },
    locationBadge: {
        color: "#000000",
        fontSize: RFValue(12),
        fontWeight: '600',
        textTransform: 'uppercase',
        backgroundColor: 'rgba(0, 155, 81, 0.20)',
        paddingTop: 2,
        paddingBottom: 2,
        paddingLeft: 4,
        paddingRight: 4,
        borderRadius: 4,
        width: 54,
        textAlign: 'center'

    },
});

export default styles;
