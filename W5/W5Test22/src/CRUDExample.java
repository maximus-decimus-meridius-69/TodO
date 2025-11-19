import java.sql.*;

public class CRUDExample {
    static String JDBC_URL="jdbc:mysql://localhost:3306/Test22";
    static String USERNAME="root";
    static String PASSWORD="Yash@4606";
    public static void main(String[] args) throws SQLException {

        try(Connection conn=DriverManager.getConnection(JDBC_URL,USERNAME,PASSWORD)){
            System.out.println("Connected to database");
            insertRecord(conn,"Salaar",50000);
            readRecords(conn);
            updateRecord(conn,1,"Salaar Updated",55000);
            readRecords(conn);
            deleteRecord(conn,1);
            readRecords(conn);
        }
    }

    public static void insertRecord(Connection conn,String name,int sal) throws SQLException{
        String sql="INSERT INTO EMPLOEES (name,sal) VALUES (?,?)";
        try(PreparedStatement ps=conn.prepareStatement(sql)){
            ps.setString(1,name);
            ps.setInt(2,sal);
            ps.executeUpdate();
            System.out.println("Record Inserted");
        }
    }

    public static void readRecords(Connection conn) throws SQLException{
        String sql="SELECT * FROM EMPLOEES";
        try(
            Statement smt=conn.createStatement();
            ResultSet rs=smt.executeQuery(sql);
        ){
            System.out.println("\n---EMPLOYESS TABLE---");
            while(rs.next()){
                System.out.println(rs.getInt("id")+" | "+
                                   rs.getString("name")+" | "+
                                   rs.getInt("sal"));
            }
        }
    }

    public static void updateRecord(Connection conn,int id,String newName,int newSal) throws SQLException{
        String sql="UPDATE EMPLOEES SET name=?, sal=? WHERE id=?";
        try(PreparedStatement ps=conn.prepareStatement(sql)){
            ps.setString(1,newName);
            ps.setInt(2,newSal);
            ps.setInt(3,id);
            ps.executeUpdate();
            System.out.println("Record Updated");
        }
    }

    public static void deleteRecord(Connection conn,int id) throws SQLException{
        String sql="DELETE FROM EMPLOEES WHERE id=?";
        try(PreparedStatement ps=conn.prepareStatement(sql)){
            ps.setInt(1,id);
            ps.executeUpdate();
            System.out.println("Record Deleted");
        }
        try(Statement st = conn.createStatement()){
            st.execute("TRUNCATE TABLE emploees");
        }
    }
}
