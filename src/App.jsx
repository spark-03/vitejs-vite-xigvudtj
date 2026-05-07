export default function App() {

  return (

    <div style={{
      padding:20,
      fontFamily:'Arial',
      background:'#f3f4f6',
      minHeight:'100vh'
    }}>

      <h1 style={{
        textAlign:'center',
        marginBottom:20
      }}>
        Loan Tracker
      </h1>

      <div style={{
        background:'white',
        padding:20,
        borderRadius:16,
        marginBottom:20
      }}>

        <h2>Dashboard</h2>

        <p>Total Customers: 0</p>

        <p>Active Loans: 0</p>

      </div>

      <div style={{
        background:'white',
        padding:20,
        borderRadius:16
      }}>

        <h2>Add Customer</h2>

        <input
          placeholder="Token"
          style={{
            width:'100%',
            padding:12,
            marginTop:10
          }}
        />

        <button style={{
          width:'100%',
          padding:12,
          marginTop:15,
          background:'#2563eb',
          color:'white',
          border:'none',
          borderRadius:10
        }}>
          Save Customer
        </button>

      </div>

    </div>
  )
}