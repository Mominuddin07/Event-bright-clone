import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CreditCard, ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { Event } from '../types';
import { eventsApi } from '../api/events.api';
import { ticketsApi } from '../api/tickets.api';
import { useAuth } from '../contexts/AuthContext';

export default function TicketPurchase() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [mockCard, setMockCard] = useState('4111 1111 1111 1111');

  useEffect(() => {
    if (!id) return;
    eventsApi.getOne(id).then(setEvent).catch(() => navigate('/events')).finally(() => setLoading(false));
  }, [id]);

  const handlePurchase = async () => {
    if (!user) { navigate('/login'); return; }
    if (!event?.isFree && !mockCard.trim()) { toast.error('Please enter card details'); return; }
    setRegistering(true);
    try {
      const ticket = await ticketsApi.register(event.id, event.isFree ? undefined : mockCard);
      toast.success('Ticket purchased successfully!');
      navigate(`/events/${event.id}`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Purchase failed');
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/2 mb-4" />
        <div className="h-64 bg-gray-200 rounded-xl" />
      </div>
    );
  }

  if (!event) return null;

  const spotsLeft = event.spotsLeft ?? event.capacity;
  const isFull = spotsLeft === 0;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(`/events/${event.id}`)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <ArrowLeft size={16} /> Back to Event
      </button>

      <h1 className="text-3xl font-bold text-gray-900 mb-6">Purchase Ticket</h1>

      {/* Event Summary */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">{event.title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-3">
            <Calendar className="text-pink-600" size={18} />
            <div>
              <div className="text-sm font-medium text-gray-800">
                {format(new Date(event.startDate), 'EEEE, MMMM d, yyyy')}
              </div>
              <div className="text-sm text-gray-600">
                {format(new Date(event.startDate), 'h:mm a')} – {format(new Date(event.endDate), 'h:mm a')}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="text-pink-600" size={18} />
            <div className="text-sm font-medium text-gray-800">{event.location}</div>
          </div>
        </div>
        <div className="text-lg font-bold text-gray-900">
          {event.isFree ? 'Free' : `$${event.ticketPrice}`}
        </div>
        <p className="text-sm text-gray-500">{spotsLeft} spots left</p>
      </div>

      {/* Purchase Form */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        {isFull ? (
          <div className="text-center text-gray-500">This event is full.</div>
        ) : (
          <>
            {!event.isFree && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Details</h3>
                <div className="bg-pink-50 rounded-lg p-3 mb-4 text-sm text-pink-700">
                  This is a mock payment for demo purposes.
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                    <input
                      value={mockCard}
                      onChange={(e) => setMockCard(e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="4111 1111 1111 1111"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                      <input defaultValue="12/28" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" readOnly />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                      <input defaultValue="123" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" readOnly />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
              <span className="font-medium">Total</span>
              <span className="font-bold text-pink-600">{event.isFree ? 'Free' : `$${event.ticketPrice}`}</span>
            </div>
            <button
              onClick={handlePurchase}
              disabled={registering}
              className="w-full bg-pink-600 text-white py-3 rounded-xl font-semibold hover:bg-pink-700 transition-colors flex items-center justify-center gap-2"
            >
              <CreditCard size={18} />
              {registering ? 'Processing...' : event.isFree ? 'Register for Free' : 'Purchase Ticket'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}