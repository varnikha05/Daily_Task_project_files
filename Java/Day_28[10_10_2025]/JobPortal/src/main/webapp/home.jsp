<%@ page session="true" %>
<%
    String username = (String) session.getAttribute("username");
    if(username == null){
        response.sendRedirect("login.html");
    }
%>
<!DOCTYPE html>
<html>
<head>
    <title>Home</title>
    <link href="path/to/your/compiled/tailwind.css" rel="stylesheet"> 
    <style>
    body { font-family: Arial; background-color: white; }
    .container { width: 80%; margin: auto; text-align: center; }
    .card {
      display: inline-block;
      width: 200px; height: 120px;
      margin: 20px; padding: 20px;
      background: cyan; border-radius: 10px;
      box-shadow: 0 0 5px rgba(0,0,0,0.2);
    }
    a { text-decoration: none; color: #006daf; font-weight: bold; }
  </style>
  
  
</head>
<body>
  <header class="bg-blue-600 text-white p-4">
        <!-- Header content -->
    </header>

    <main>
      <section class="hero-section bg-gradient-to-r from-blue-500 to-purple-600 text-white py-20 text-center">
    <div class="container mx-auto px-4">
        <h1 class="text-5xl font-bold mb-4">Welcome to Our Amazing Service</h1>
        <p class="text-xl mb-8">Discover how we can help you achieve your goals.</p>
       
    </div>
            
        </section>

        <section class="features-section py-16">
          
        </section>

        <section class="cta-section bg-blue-500 text-white py-12 text-center">
            
        
    
 
<div class="container">
  <h2>Welcome, <%=username %></h2>
 
  <div class="card">
    <a href="apply.html">Apply Job</a>
  </div>
 
  <div class="card">
    <a href="ViewStatusServlet">Job Status</a>
  </div>
 
 
 
  <div class="card">
    <a href="LogoutServlet">Logout</a>
  </div>
</div>

</section>
</main>
    <footer class="bg-gray-800 text-white p-6 text-center">
        <!-- Footer content -->
    </footer>
 
</body>
</html>