
import React from 'react';
import { ApiClient } from '../../common/apiClient';
import { RNToasty } from 'react-native-toasty';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Badge } from 'react-native-elements';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import * as constClass from '../../../consts';
import CheckSolde from '../../services/checkSolde';
import { Camera } from "expo-camera";
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './DashboardStyle';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faBell,faSackDollar, faChargingStation
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesome } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import SvgUri from 'react-native-svg-uri'; 
const API_URL = constClass.API_URL;
const BUSINESS = 'ROLE_BUSINESS';
export default class Dashboard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      transaction: [],
      solde: '',
      firstname: '',
      lastname: '',
      email: '',
      telephone: '',
      userToken: '',
      role: '',
      hasPermission: null,
      isSoldeVisible: true,

    };
  }
  
  formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');
  }


  componentDidMount() {
    const { navigation, route } = this.props;
    this._unsubscribe = navigation.addListener("focus", () => {
      navigation.setOptions({
        headerRight: () => (
          <View style={{ paddingHorizontal: 10 }}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("TabAccueil", {
                  screen: "NotificationsScreen",
                })
              }
            >
              <FontAwesomeIcon icon={faBell} size={20} />
              {this.state.notifs > 0 && (
                <Badge
                  status="warning"
                  value={this.state.notifs}
                  containerStyle={{ position: "absolute", top: -8, right: -5 }}
                  size={7}
                />
              )}
            </TouchableOpacity>
          </View>
        ),
      });
      this.requestCameraPermission();
      this.getTransaction();
      this.getNotifs();
    });
    this.loadSoldeVisibility();
  }

  loadSoldeVisibility = async () => {
    try {
      const isSoldeVisible = await AsyncStorage.getItem('isSoldeVisible');
      if (isSoldeVisible !== null) {
        this.setState({ isSoldeVisible: JSON.parse(isSoldeVisible) });
      }
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  toggleSoldeVisibility = async () => {
    try {
      const newVisibility = !this.state.isSoldeVisible;
      await AsyncStorage.setItem('isSoldeVisible', JSON.stringify(newVisibility));
      this.setState({ isSoldeVisible: newVisibility });
    } catch (error) {
      console.error("Failed to save solde visibility:", error);
    }
  };

  requestCameraPermission = async () => {
    const status = await Camera.requestCameraPermissionsAsync();
    this.setState({
      hasPermission: status
    })
  }


  componentWillUnmount() {
    this._unsubscribe()
  }

  getNotifs() {
    ApiClient.get(`${API_URL}notifications/unread`)
      .then((response) => {
        this.props.navigation.setParams({ countNotifs: response.data });
        this.setState({ notifs: response.data });
      })
      .catch((error) => {
        Toast.show({
          type: "error",
          text1: error.response.data.title,
        });
      });
  }

  async getAccountInfo() {
    const firstname = await AsyncStorage.getItem('firstname');
    const lastname = await AsyncStorage.getItem('lastname');
    const email = await AsyncStorage.getItem('email');
    const telephone = await AsyncStorage.getItem('telephone');
    const businessName = await AsyncStorage.getItem('businessName');
    const role = await AsyncStorage.getItem('role');
    this.setState({
      firstname: firstname,
      lastname: lastname,
      email: email,
      telephone: telephone,
      businessName: businessName,
      role: role
    });
  }


  getTransaction = async () => {
    ApiClient.get(API_URL + `professionals/balance`)
      .then(response => {
        this.getNotifs();
        this.getAccountInfo();
        this.setState({
          solde: this.formatNumber(response.data.solde),
          cin: this.formatNumber(response.data.cashIn),
          cout: this.formatNumber(response.data.cashOut),
        });
      })
      .catch(error => {
        Toast.show({
          type: "error",
          text1: error.response.data.title
        });
      });
  };

  onRead = (nfc, qr) => {
    if (nfc === null)
      return CheckSolde(qr)
    else
      return CheckSolde(nfc)
  }

  renderPro() {
    return (
      <View>
        <Text style={styles.cardLabel}>Mes fonctions</Text>
        <View style={styles.btncontainer}>
          <View style={styles.btncontainer2}>
            <TouchableOpacity
              onPress={() => this.props.navigation.navigate('DebitScreen', { businessName: this.state.businessName })}
              style={styles.btn1Container}>
              <View style={styles.btn1details}>
                <MaterialCommunityIcons name='account-cash-outline' size={34} color="#F99F1B" />
                <Text style={styles.buttonT}>Encaisser</Text>
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.btncontainer2}>
            <TouchableOpacity
              onPress={() => this.props.navigation.navigate('RechargerClientScreen')}
              disabled={this.state.role === 'ROLE_BUSINESS'}
              style={styles.btn2Container}>
              <View style={styles.btn1details}>
                <FontAwesomeIcon icon={faChargingStation} size={26} color ="#FF4267"/>
                <Text style={styles.buttonT}>Recharger</Text>
                <Text style={styles.buttonT2}>client</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => this.props.navigation.navigate('MakeTransactionScreen', { onRead: this.onRead.bind(this) })}
              style={styles.btn3Container}>
              <View style={styles.btn1details}>
              <FontAwesomeIcon icon={faSackDollar} size={26} color ="#0890FE"/>
                <Text style={styles.buttonT}>Consulter</Text>
                <Text style={styles.buttonT2}>solde client</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )
  }


  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.cardLabel}>Mon compte</Text>
        <View
          style={{
            height: '24%',
            width: '92%',
            backgroundColor: "#FFFFFF",
            borderTopLeftRadius: 9,
            borderTopRightRadius: 9,
            borderBottomRightRadius: 9,
            borderBottomLeftRadius: 9,
            position: 'relative',
            overflow: 'hidden',
            zIndex: 22,
            marginRight: 0,
            marginBottom: 0,
            marginLeft: 10
          }}>

          <View>
            <View style={styles.imageBottomLeftContainer}>
              <Image
                source={require('../../../assets/images/caissej1.png')}
                style={styles.imageC}
              />
            </View>
            <View style={styles.imageTopRightContainer}>
              <Image
                source={require('../../../assets/images/compte.png')}
                style={styles.imageC}
              />
            </View>
          </View>
          <View style={styles.soldeRowContainer}>
            <View>
              <View style={styles.userSummaryContainer}>
                <Text style={styles.userSummary}>
                  {' '}
                  {this.state.businessName}{' '}
                </Text>
              </View>
              <View style={styles.soldeSummaryContainer}>
                <Text style={styles.soldeLabel}>Solde Total</Text>
                <View style={{ flexDirection: 'row' }}>
                  {
                    this.state.isSoldeVisible ?
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={styles.soldeSummary}>{this.state.solde}</Text>
                        <Text style={{ fontSize: 15 }}>FCFA</Text>
                      </View>
                      :
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={styles.soldeSummary}>****</Text>
                      </View>

                  }
                  <TouchableOpacity onPress={this.toggleSoldeVisibility}>
                    <FontAwesome
                      name={this.state.isSoldeVisible ? 'eye' : 'eye-slash'}
                      size={24}
                      color="black"
                      style={{ marginLeft: 15 }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

          </View>
        </View>
        <Text style={styles.cardLabel}>Ma caisse du jour</Text>
        <View
          style={styles.mouvContainer}>
          <View style={styles.imageTopLeftContainer}>
            <Image
              source={require('../../../assets/images/caissej2.png')}
              style={styles.image}
            />
          </View>
          <View style={styles.imageBottomRightContainer}>
            <Image
              source={require('../../../assets/images/caissej1.png')}
              style={styles.image}
            />
          </View>
          <View style={styles.mouvText}>
            <Image
              style={styles.updateIcon}
              source={require("../../../assets/images/encaissement.png")}
            />
            <View style={{ flexDirection: "column" }}>
              <Text style={{ fontSize: 14 }}>Encaissements</Text>
              <Text style={{ fontSize: 17, fontWeight: 'bold' }}>{this.state.cin} F </Text>

            </View>
          </View>
          <View
            style={{
              width: 1.048,
              height: 44.016,
              position: 'relative',
              marginTop: 0,
              marginRight: 'auto',
              backgroundColor: '#E5E7E9',
              marginBottom: 0,
              marginLeft: 'auto',
              transform: [{ rotate: '180deg' }],
            }}
          />
          {this.state.role === BUSINESS ?
            <View style={styles.mouvText}>
              <Text style={styles.cashText}>
                <Image
                  style={styles.updateIcon}
                  source={require("../../../assets/images/recharge.png")}
                />{' '}
                {this.state.cout}{' '}
                <Text style={{ fontSize: 12, color: "black", marginLeft: 2 }}>
                  FCFA
                </Text>
              </Text>
              <Text style={{ fontSize: 10 }}>Rendus-monnaies</Text>
            </View>
            :
            <View style={styles.mouvText}>
              <Image
                style={styles.updateIcon}
                source={require("../../../assets/images/recharge.png")}
              />
              <View style={{ flexDirection: "column" }}>
                <Text style={{ fontSize: 14 }}>Rechargements</Text>
                <Text style={{ fontSize: 17, fontWeight: 'bold' }}>{this.state.cout} F </Text>

              </View>
            </View>
          }
        </View>
        {this.renderPro()
        }
      </View>
    );
  }
}
