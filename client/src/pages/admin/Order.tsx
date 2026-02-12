import { Title } from '@components/admin';
import { orders } from '@constants';
import { Edit, ExternalLink } from 'lucide-react';

const Order = () => {
  return (
    <div className='order'>
      <Title title='Orders' />

      <div>
        <table>
          <thead>
            <tr>
              <th>Order Id</th>
              <th>Customer</th>
              <th>Vehicle</th>
              <th>Order Date</th>
              <th>Received By</th>
              <th>Order Status</th>
              <th>View/Edit</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(
              ({
                orderId,
                customerName,
                vehicle,
                vehicleYear,
                vehiclePlate,
                orderDate,
                receivedBy,
                orderStatus,
              }) => (
                <tr key={orderId}>
                  <td>{orderId}</td>
                  <td>{customerName}</td>
                  <td>
                    <strong>{vehicle}</strong>
                    <span className=''>{vehicleYear}</span>
                    <span>{vehiclePlate}</span>
                  </td>
                  <td>{orderDate}</td>
                  <td>{receivedBy}</td>
                  <td>
                    <span
                      className={`text-center rounded-full flex items-center justify-center py-0.5 max-lg:px-1 ${orderStatus === 'Completed' ? 'bg-[#28a745] text-white' : orderStatus === 'In progress' ? 'bg-[#FFC108]' : 'bg-[#6D757D] text-white'}`}>
                      {orderStatus}
                    </span>
                  </td>

                  <td className='text-center'>
                    <button
                      className='cursor-pointer mr-3'
                      aria-label='Edit order'>
                      <Edit
                        size={18}
                        className='text-dark-blue inline-flex '
                        strokeWidth={3}
                      />
                    </button>
                    <button className='cursor-pointer' aria-label='View order'>
                      <ExternalLink
                        size={18}
                        className='text-dark-blue inline-flex'
                        strokeWidth={3}
                      />
                    </button>{' '}
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Order;
