import { StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp
} from 'react-native-responsive-screen'
import normalize from '../../common/Normalize';
import * as constClass from '../../../consts';
import Responsive from 'react-native-lightweight-responsive';

export default StyleSheet.create({
  container: {
    flex: 1,
    margin: '1%',
    width: wp('100%'),
    backgroundColor: '#f6f6f6',
  },

  rowView: {
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'stretch',
    justifyContent: 'center',

  },

  cashText: {
    fontSize: constClass.TITLE,
    color: 'black'
  },

  columnView: {
    flex: 1,
    alignContent: 'center',
    alignItems: 'center',
  },

  userSummaryContainer: {
    width: '100%',
    borderBottomColor: 'orange',
    padding: Responsive.width(5),
    marginBottom: Responsive.width(5),
    marginTop: Responsive.width(10),
    marginLeft: Responsive.width(10)
  },

  userSummary: {
    color: '#f99f1b',
    position: 'relative',
    textAlign: 'left',
    fontSize: 18,
    paddingLeft: Responsive.width(10)
  },

  usermouv: {
    color: '#002',
    fontSize: constClass.CONTENT_TEXT,
  },

  soldeSummaryContainer: {
    color: '#005C96',
    paddingLeft: Responsive.width(10),
    marginLeft: Responsive.width(16)
  },

  soldeSummary: {
    color: '#000',
    fontSize: 50,
    marginTop: 3,
  },

  soldeLabel: {
    fontWeight: "bold", marginLeft: 2,
  },

  soldeRowContainer: { flex: 5, flexDirection: 'row' },

  cardLabel: { color: '#000', marginLeft: '2.5%', fontSize: Responsive.height(15), marginBottom: '2.5%', marginTop: '3.7%', fontWeight: 'bold' },

  mouvContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    height: '10%',
    width: '92%',
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    borderBottomLeftRadius: 9,
    position: 'relative',
    overflow: 'hidden',
    marginRight: '0%',
    marginBottom: '0%',
    marginLeft: '2.5%',
    marginTop: '3%',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    backgroundColor: '#fff'
  },

  mouvText: { flex: 1, alignItems: 'center', alignContent: 'center', flexDirection: 'row' },

  solde: {
    height: normalize(60, 'height'),
    color: '#005C96',
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: constClass.CONTENT_TEXT,
    letterSpacing: 0.1,
    padding: 3
  },


  btncontainer: {
    flexGrow: 1,
    margin: '2.5%',
    marginRight: '2.5%',
    width: '92%',
    alignContent: 'center',
    alignItems: 'center',
    marginTop: 0,
    marginBottom: 0,
    padding: 0,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  btncontainer2: {
    flexDirection: 'row',
    height: '32%',
    marginTop: 0,
    marginRight: 'auto',
    marginBottom: 0,
    marginLeft: 'auto',
  },

  btn1Container: {
    flex: 1,
    backgroundColor: '#fff',
    height: '82%',
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    borderBottomLeftRadius: 9,
  },

  btn2Container: {
    flex: 1,
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    borderBottomLeftRadius: 9,
    backgroundColor: '#fff',
    position: 'relative',
    height: '82%',
    alignContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },

  btn3Container: {
    flex: 1,
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    borderBottomLeftRadius: 9,
    position: 'relative',
    backgroundColor: '#fff',
    height: '82%',
    alignContent: 'center',
    alignItems: 'center',
  },

  btn1details: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 16,
    marginVertical: 5,
    height: '70%',
    alignContent: "center",
    alignItems: "center",
    marginHorizontal: 0
  },

  rechargeText: {
    fontSize: Responsive.height(15),
    color: '#F59E00',
    fontFamily: "Poppins-SemiBold",
  },
  buttonT: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    alignContent: 'center',
    alignItems: 'center',
    marginTop: "2.5%",
    fontFamily: "Poppins",
  },
  buttonT2: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    alignContent: 'center',
    alignItems: 'center',
    fontFamily: "Poppins",
  },

  imageIcon: {
    width: wp('7%'), height: Responsive.height(15)
  },

  updateIcon: {
    width: wp('6%'), height: Responsive.height(20), margin: 15,
  },

  walletIcon: {
    flex: 1, alignContent: 'center', alignItems: 'flex-end', padding: 7
  },
  imageBottomLeftContainer: {
    position: 'absolute',
    bottom: -190,
    left: -18,
  },
  imageTopRightContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  imageTopLeftContainer: {
    position: 'absolute',
    top: -20,
    left: -30,
  },
  imageBottomRightContainer: {
    position: 'absolute',
    bottom: -30,
    right: -20,
  },
  image: {
    width: Responsive.width(43),
    height: Responsive.height(40),
  },
  imageC: {
    width: Responsive.width(45),
    height: Responsive.height(35),
  },

})