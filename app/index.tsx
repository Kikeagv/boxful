import { useState, useMemo } from 'react';
import { Stack } from 'expo-router';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header } from '@/components/Header';
import { DeliveryOption } from '@/components/DeliveryOption';
import { Field } from '@/components/Field';
import { Checkbox } from '@/components/Checkbox';
import { ActionButton } from '@/components/ActionButton';
import { BottomSheet } from '@/components/BottomSheet';
import { AddressItem } from '@/components/AddressItem';
import { ClientItem } from '@/components/ClientItem';

type DeliveryType = 'home' | 'agency' | 'locker';

// Mock address data
const ADDRESSES = [
  { id: '1', title: 'Sucursal Escalón', address: 'Colonia Escalón, Avenida La Revolución, #25, San Salvador, San Salvador' },
  { id: '2', title: 'Bodega 1', address: 'Calle 2, #10, Santa Tecla, La Libertad' },
  { id: '3', title: 'Sucursal San Miguel', address: 'Avenida 25 de Noviembre, #50, San Miguel, San Miguel' },
  { id: '4', title: 'Sucursal Soyapango', address: 'Calle Libertad, #15, Soyapango, San Salvador' },
  { id: '5', title: 'Bodega 2', address: 'Avenida Los Angeles, #22, La Paz, La Paz' },
  { id: '6', title: 'Bodega 3', address: 'Calle Principal, #30, San Vicente, San Vicente' },
];

// Mock favorite clients data
const FAVORITE_CLIENTS = [
  { id: '1', name: 'Carlos Menjivar', address: 'Colonia Escalón, Avenida Las Delicias, #12, San Salvador, San Salvador' },
  { id: '2', name: 'María García', address: 'Barrio San Antonio, Calle Los Cerezos, #5, San Salvador, San Salvador' },
  { id: '3', name: 'José Martínez', address: 'Urbanización La Hacienda, Calle La Paz, #78, San Salvador, San Salvador' },
  { id: '4', name: 'Lucía Romero', address: 'Colonia Santa Elena, Avenida El Libertador, #21, San Salvador, San Salvador' },
  { id: '5', name: 'Andrés Salazar', address: 'Colonia Médica, Calle Principal, #45, San Salvador, San Salvador' },
  { id: '6', name: 'Ana López', address: 'Colonia La Sultana, Calle 10, #2, San Salvador, San Salvador' },
];

export default function CreateShipment() {
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryType>('home');
  const [saveAsFavorite, setSaveAsFavorite] = useState(false);

  // Address picker state
  const [addressPickerVisible, setAddressPickerVisible] = useState(false);
  const [addressSearch, setAddressSearch] = useState('');
  const [selectedAddress, setSelectedAddress] = useState<typeof ADDRESSES[0] | null>(null);

  // Favorite clients picker state
  const [clientPickerVisible, setClientPickerVisible] = useState(false);
  const [clientSearch, setClientSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState<typeof FAVORITE_CLIENTS[0] | null>(null);
  // Form state
  const [formData, setFormData] = useState({
    collectionAddress: '',
    clientSearch: '',
    fullName: '',
    phone: '',
    additionalPhone: '',
    department: '',
    municipality: '',
    destinationAddress: '',
    reference: '',
    instructions: '',
    orderNumber: '',
  });

  const updateFormField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Filter addresses based on search
  const filteredAddresses = useMemo(() => {
    if (!addressSearch.trim()) return ADDRESSES;
    const query = addressSearch.toLowerCase();
    return ADDRESSES.filter(
      (addr) =>
        addr.title.toLowerCase().includes(query) ||
        addr.address.toLowerCase().includes(query)
    );
  }, [addressSearch]);

  // Handle address selection
  const handleSelectAddress = (address: typeof ADDRESSES[0]) => {
    setSelectedAddress(address);
    setAddressPickerVisible(false);
    setAddressSearch('');
  };

  // Filter clients based on search
  const filteredClients = useMemo(() => {
    if (!clientSearch.trim()) return FAVORITE_CLIENTS;
    const query = clientSearch.toLowerCase();
    return FAVORITE_CLIENTS.filter(
      (client) =>
        client.name.toLowerCase().includes(query) ||
        client.address.toLowerCase().includes(query)
    );
  }, [clientSearch]);

  // Handle client selection
  const handleSelectClient = (client: typeof FAVORITE_CLIENTS[0]) => {
    setSelectedClient(client);
    updateFormField('fullName', client.name);
    setClientPickerVisible(false);
    setClientSearch('');
  };

  return (
    <SafeAreaView className={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Scrollable Content */}
      <ScrollView className={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header with integrated title and step indicator */}
        <Header title="Crear un envío" currentStep={1} />

        {/* Delivery Options Section */}
        <Text className={styles.sectionTitle}>¿Cómo necesitas la entrega?</Text>

        <View className={styles.deliveryOptions}>
          <DeliveryOption
            icon={require('../assets/selectoricon1.png')}
            label="Entrega en domicilio"
            selected={selectedDelivery === 'home'}
            onPress={() => setSelectedDelivery('home')}
          />
          <DeliveryOption
            icon={require('../assets/selectoricon2.png')}
            label="Entrega en agencia"
            selected={selectedDelivery === 'agency'}
            onPress={() => setSelectedDelivery('agency')}
          />
          <DeliveryOption
            icon={require('../assets/selectoricon3.png')}
            label="Entrega en Locker"
            selected={selectedDelivery === 'locker'}
            onPress={() => setSelectedDelivery('locker')}
          />
        </View>

        {/* Collection Address Section */}
        <View className={styles.collectionSection}>
          <Text className={styles.sectionTitle}>Dirección de recolección</Text>
          <View className={styles.collectionContent}>
            <Field
              label="Seleccionar dirección"
              placeholder="Seleccionar dirección"
              showSearchIcon
              tipo="lista"
              estado={selectedAddress ? 'lleno' : 'default'}
              value={selectedAddress?.title}
              onPress={() => setAddressPickerVisible(true)}
            />
            <TouchableOpacity>
              <Text className={styles.blueLink}>Usar una dirección diferente</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Destination Address Section */}
        <Text className={styles.sectionTitle}>Dirección del destinatario</Text>

        <View className={styles.formSection}>
          <Field
            label="Buscar cliente favorito"
            placeholder="Buscar cliente favorito"
            showSearchIcon
            tipo="lista"
            estado={selectedClient ? 'lleno' : 'default'}
            value={selectedClient?.name}
            onPress={() => setClientPickerVisible(true)}
          />

          <Field
            placeholder="Nombre completo"
            tipo="texto"
            value={formData.fullName}
            onChangeText={(text: string) => updateFormField('fullName', text)}
          />

          <Field
            placeholder="Teléfono"
            tipo="texto"
            keyboardType="phone-pad"
            value={formData.phone}
            onChangeText={(text: string) => updateFormField('phone', text)}
          />

          <Field
            placeholder="Teléfono adicional (Opcional)"
            tipo="texto"
            keyboardType="phone-pad"
            value={formData.additionalPhone}
            onChangeText={(text: string) => updateFormField('additionalPhone', text)}
          />

          <Field
            placeholder="Departamento"
            tipo="lista"
            value={formData.department}
            onPress={() => {
              /* Open department picker */
            }}
          />

          <Field
            placeholder="Municipio"
            tipo="lista"
            value={formData.municipality}
            onPress={() => {
              /* Open municipality picker */
            }}
          />

          <Field
            placeholder="Dirección del destinatario"
            tipo="texto"
            value={formData.destinationAddress}
            onChangeText={(text: string) => updateFormField('destinationAddress', text)}
          />

          <Field
            placeholder="Punto de referencia"
            tipo="texto"
            value={formData.reference}
            onChangeText={(text: string) => updateFormField('reference', text)}
          />

          <Field
            placeholder="Indicaciones (Opcional)"
            tipo="texto"
            value={formData.instructions}
            onChangeText={(text: string) => updateFormField('instructions', text)}
          />

          <Field
            placeholder="Número de orden tienda (Opcional)"
            tipo="texto"
            value={formData.orderNumber}
            onChangeText={(text: string) => updateFormField('orderNumber', text)}
          />

          {/* Checkbox */}
          <View className={styles.checkboxContainer}>
            <Checkbox
              label="Guardar como favorito"
              checked={saveAsFavorite}
              onToggle={() => setSaveAsFavorite(!saveAsFavorite)}
            />
          </View>
        </View>

        {/* Action Button */}
        <View className={styles.buttonContainer}>
          <ActionButton title="Siguiente" onPress={() => { }} />
        </View>
      </ScrollView>

      {/* Address Picker Bottom Sheet */}
      <BottomSheet
        visible={addressPickerVisible}
        title="Direcciones de recolección"
        showSearch
        searchPlaceholder="Buscar dirección"
        searchValue={addressSearch}
        onSearchChange={setAddressSearch}
        onClose={() => {
          setAddressPickerVisible(false);
          setAddressSearch('');
        }}
      >
        {filteredAddresses.map((address) => (
          <AddressItem
            key={address.id}
            title={address.title}
            address={address.address}
            onPress={() => handleSelectAddress(address)}
          />
        ))}
      </BottomSheet>

      {/* Favorite Clients Picker Bottom Sheet */}
      <BottomSheet
        visible={clientPickerVisible}
        title="Clientes favoritos"
        showSearch
        searchPlaceholder="Buscar dirección"
        searchValue={clientSearch}
        onSearchChange={setClientSearch}
        onClose={() => {
          setClientPickerVisible(false);
          setClientSearch('');
        }}
      >
        {filteredClients.map((client) => (
          <ClientItem
            key={client.id}
            name={client.name}
            address={client.address}
            onPress={() => handleSelectClient(client)}
          />
        ))}
      </BottomSheet>
    </SafeAreaView>
  );
}

const styles = {
  safeArea: 'flex-1 bg-white',
  scrollView: 'flex-1 px-6',
  title: 'text-2xl font-semibold text-primary mb-4',
  sectionTitle: 'text-[22px] font-medium text-primary mt-6 mb-3',
  deliveryOptions: 'gap-3',
  collectionSection: 'gap-3 py-2',
  collectionContent: 'gap-1 items-center',
  blueLink: 'text-[17px] font-medium text-[#2e49ce] underline',
  linkContainer: 'py-2',
  link: 'text-primary text-sm underline',
  formSection: 'gap-3',
  checkboxContainer: 'py-2 items-center',
  buttonContainer: 'pt-4 pb-8',
};
