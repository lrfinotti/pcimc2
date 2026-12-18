---
jupytext:
  formats: ipynb,sage:percent,md:myst
  text_representation:
    extension: .md
    format_name: myst
    format_version: 0.13
    jupytext_version: 1.19.7
kernelspec:
  name: sagemath
  display_name: passagemath 10.8.15
  language: sage
---

# The RSA Cryptosystem

+++

## Euler's Formula

Before we introduce a new and important public-key cryptosystem, we need some theory.  We start by reviewing some facts from [the chapter on powers in $\mathbb{Z}/m\mathbb{Z}$](#ch-powers):

:::{prf:definition} The Euler $\varphi$-Function
:label: def-euler_phi-2

Given a positive integer $m$, we defined $\varphi(m)$ as $|(\mathbb{Z}/m\mathbb{Z})^{\times}|$, i.e., the number of elements of $(\mathbb{Z}/m\mathbb{Z})^{\times}$, in other words
```{math}
\varphi(m) = |\{a \in \{1, 2, \ldots, m-1\} \; : \; \gcd(a, m) = 1 \}|.
```

We also define $\varphi(1)$ as $1$.  This function is called the *Euler $\varphi$ function*.
:::

(Remember that for a set $S$, we denote by $|S|$ the *number of elements* in the set.)

:::{prf:theorem} Formula for $\varphi(m)$
:label: th-phi_comp-2


Let $m$ be a positive integer greater than one and
```{math}
m = p_1^{e_1} \cdot p_2^{e_2} \cdots p_k^{e_k}
```
be its prime decomposition.  Then
```{math}
\varphi(m) = \left( (p_1 - 1) \cdot p_1^{e_1 -1} \right) \cdot \left((p_2 - 1) \cdot p_2^{e_2 - 1}\right) \cdots \left((p_k - 1) \cdot p_k^{e_k - 1}\right).
```
:::


:::{prf:theorem} Euler's Theorem
:label: th-euler-2


Let $a$ be a unit in $\mathbb{Z}/m\mathbb{Z}$ (i.e., $\gcd(a, m) = 1$).  Then $a^{\varphi(m)} = 1$ in $\mathbb{Z}/m\mathbb{Z}$ (i.e., $a^{\varphi(m)} \equiv 1 \pmod{m}$).
:::

:::{prf:proposition} Reducing Powers
:label: pr-power_eq_1-2


Let $a$ be in $\mathbb{Z}/m\mathbb{Z}$ and suppose that $k$ is a *positive* integer such that $a^k = 1$.  Then, if $r \equiv s \pmod{k}$ (so, modulo $k$, *and not $m$*!), then $a^r = a^s$.  Therefore, we can reduce exponents modulo $k$ (and not $m$).
:::



In this chapter we will deal with a modulus $N = pq$, where $p$ and $q$ are two distinct (*very* large) primes.  So, we have that $\varphi(N)=(p-1)(q-1)$.  Then, by {prf:ref}`Euler's Theorem <th-euler-2>`, we have that if $\gcd(a, N) = 1$, then $a^{(p-1)(q-1)} = 1$ in $\mathbb{Z}/N\mathbb{Z}$.  But we can do better:

:::{prf:theorem} Euler's Formula
:label: th-order_pq


Let $p$ and $q$ be distinct primes, $N = pq$, and $g = \gcd((p-1), (q-1))$, and $a \in (\mathbb{Z}/N\mathbb{Z})^{\times}$.  Then, $a^{(p-1)(q-1)/g} = 1$ (in $\mathbb{Z}/N\mathbb{Z}$).  In particular, if both $p$ and $q$ are odd, we have that $a^{(p-1)(q-1)/2} = 1$.
:::

:::{note}
Note how we could reduce the power necessary to obtain $1$ from $(p-1)(q-1)$ to $(p-1)(q-1)/g$.
:::

:::{prf:proof}

Since $\gcd(a, pq) = 1$ (as $a$ is a unit in $\mathbb{Z}/N\mathbb{Z}$), we have that $\gcd(a, p) = \gcd(a, q) = 1$, so $a$ (as an integer) is also a unit in $\mathbb{Z}/p\mathbb{Z}$ and $\mathbb{Z}/q\mathbb{Z}$.  Then, by {prf:ref}`Euler's Theorem <th-euler-2>`, and noting that $(p-1)/g$ and $(q-1)/g$ are both *integers*, we have that
```{math}
\begin{align*}
a^{(p-1)(q-1)/g} & = \left( a^{p-1} \right)^{(q-1)/g} \equiv 1^{(q-1)/g} = 1 \pmod{p} \qquad \Longrightarrow \qquad &p \mid a^{(p-1)(q-1)/g} - 1, \\[1.7ex]
a^{(p-1)(q-1)/g} & = \left( a^{q-1} \right)^{(p-1)/g} \equiv 1^{(p-1)/g} = 1 \pmod{q} \qquad \Longrightarrow \qquad &q \mid a^{(p-1)(q-1)/g} - 1.
\end{align*}
```

Since $\gcd(p, q) = 1$, this means that $pq \mid a^{(p-1)(q-1)/g} - 1$, i.e., $a^{(p-1)(q-1)/g} = 1$ in $\mathbb{Z}/N\mathbb{Z}$.

Note that if $p$ and $q$ are odd, then $p-1$ and $q-1$ are even and hence $2 \mid \gcd(p - 1, q - 1) = g$.  Thus, $g/2$ is an integer and hence, in $\mathbb{Z}/N\mathbb{Z}$ we have
```{math}
 a^{(p-1)(q-1)/2} = a^{(p-1)(q-1)(g/2)/g} = \left( a^{(p-1)(q-1)/g} \right)^{g/2} = 1^{g/2} = 1.
```
:::

+++

## Roots Modulo $N = pq$

The security of ElGamal's cryptosystem is based on the difficulty of solving the discrete log problem.  The security of our next cryptosystem will depend on the difficulty of taking roots modulo $N = pq$, where $p$ and $q$ are distinct large primes.

:::{admonition} Question
:class: note

Given two distinct large primes $p$ and $q$, $N = pq$, $c \in \mathbb{Z}/N\mathbb{Z}$, and a positive integer $e$, how can we find $x$ such that $x^e = c$ (in $\mathbb{Z}/N\mathbb{Z}$), i.e., find the $e$-th root of $c$ (in $\mathbb{Z}/N\mathbb{Z}$)?
:::

We start by approaching a simpler problem, when the modulus is *prime*:

:::{prf:proposition} Roots in $\mathbb{Z}/p\mathbb{Z}$
:label: prop-root_mod_p


Let $p$ be prime, $c \in \mathbb{Z}/p\mathbb{Z}$, and $e$ a positive integer with $\gcd(e, p-1) = 1$.  Then, let $d$ be the inverse of $e$ modulo $p-1$ (i.e., $ed \equiv 1 \pmod{p-1}$).  Then, in $\mathbb{Z}/p\mathbb{Z}$, we have that
```{math}
x^e = c \quad \text{if and only if} \quad x = c^d.
```
(So, $c^d$ is the *only* $e$-th root of $c$ in $\mathbb{Z}/p\mathbb{Z}$.)
:::

:::{prf:proof}

First, note that since the modulus is prime, we have that $x=0$ if and only if *any positive power* of $x$ is zero. (This follows from {prf:ref}`Euclid's Lemma <lm-euclid>`.)  So, if $c=0$, then $x^e=0$ if and only if $x=0$, and $x=0$ if and only if $x = 0 = c^d$.

So, assume that $x \neq 0$ (in $\mathbb{Z}/p\mathbb{Z}$), i.e., $x \in (\mathbb{Z}/p\mathbb{Z})^{\times}$.  Since $\varphi(p) = p-1$, by {prf:ref}`{name} <th-euler-2>` we have that $x^{p-1} = 1$.  Since $(p-1) \mid (de - 1)$, we have that $x^{de-1} = 1$, i.e., $x^{de} = x$.  Since $c = x^e \neq 0$ is also a unit, the same argument tells us that $c^{de} = c$.

So, if $x^e = c$, then raising both sides to the $d$-th power, we have that
```{math}
x = x^{de} = c^d.
```

And if $x=c^d$, then raising both sides to the $e$-th power, we have that
```{math}
x^e = c^{de} = c.
```
:::


We can apply this to the case we actually need:

:::{prf:proposition} Roots in $\mathbb{Z}/pq\mathbb{Z}$
:label: prop-root_mod_pq


Let $p$ and $q$ be distinct primes, $N=pq$, $c \in \mathbb{Z}/N\mathbb{Z}$, and $e$ a positive integer with $\gcd(e, \varphi(N)) = 1$.  Then, let $d$ be the inverse of $e$ modulo $\varphi(N)$ (i.e., $ed \equiv 1 \pmod{\varphi(N)}$).  Then
```{math}
x^e = c \quad \text{if and only if} \quad x = c^d.
```
(So, $c^d$ is the *only* $e$-th root of $c$ in $\mathbb{Z}/N\mathbb{Z}$.)
:::


:::{prf:proof}

First note that since $\gcd(e, \varphi(N)) = \gcd(e, (p-1)(q-1)) = 1$, then $\gcd(e, (p-1)) = \gcd(e, (q-1)) = 1$.  Also, since $ed \equiv 1 \pmod{(p-1)(q-1)}$, then $ed \equiv 1 \pmod{p-1}$ and $ed \equiv 1 \pmod{q-1}$.

So, if $x^e = c$ (in $\mathbb{Z}/N\mathbb{Z}$), by {prf:ref}`prop-root_mod_p`, we have
```{math}
\begin{align*}
x^e \equiv c \pmod{pq} \quad &\Longrightarrow \quad x^e \equiv c \pmod{p} \quad &\Longrightarrow \quad x \equiv c^d \pmod{p}, \\
x^e \equiv c \pmod{pq} \quad &\Longrightarrow \quad x^e \equiv c \pmod{q} \quad &\Longrightarrow \quad x \equiv c^d \pmod{q}, \\
\end{align*}
```
which together, since $\gcd(p, q) = 1$, tell us that $x \equiv c^d \pmod{N}$ (as $N=pq$), i.e., $x = c^d$ in $\mathbb{Z}/N\mathbb{Z}$.

The converse can be proved in a similar manner, again using {prf:ref}`prop-root_mod_p`.
:::


The following proposition gives a faster way to find roots in $\mathbb{Z}/N\mathbb{Z}$:

:::{prf:proposition}
:label: pr-root

Let $p$ and $q$ be distinct primes, $N = pq$, $g = \gcd(p-1, q-1)$, $e$ a positive integer, and $d$ an inverse of $e$ modulo $(p-1)(q-1)/g$.  Then, for all $c \in \mathbb{Z}/N\mathbb{Z}$, we have that $x = c^d$ is such that $x^e = c$, i.e., $c^d$ is an $e$-th root of $c$ in $\mathbb{Z}/N\mathbb{Z}$.
:::

:::{important}

This means that when finding $d$ to find the $e$-th root of $c$ (as in {prf:ref}`prop-root_mod_pq`), we can find an inverse in modulo $(p-1)(q-1)/g$ instead of modulo $(p-1)(q-1)$, which is likely faster (if $g>1$) and likely yields a smaller decryption exponent.
:::

:::{prf:proof}

By {prf:ref}`th-order_pq`, if $c$ is a unit, then we have that $c^{(p-1)(q-1)/g} = 1$, so by {prf:ref}`pr-power_eq_1-2`, we have that $c^{ed} = c^1 = c$.  If $c$ is not a unit, i.e., if $c$ is a multiple of $p$ or of $q$, then an argument similar to the one in the proof of {prf:ref}`prop-root_mod_pq`, where we look at congruences modulo $p$ and $q$ separately, gives the result.  Hence, if $x = c^d$, then $x^e = c^{de} = c$.
:::


So, if we have $N = pq$ as above, $e$ a positive integer, and $c \in (\mathbb{Z}/N\mathbb{Z})^{\times}$, and we want to solve $x^e = c$, we simply need to find an inverse of $e$ modulo $\varphi(N)$ (or modulo $(p-1)(q-1)/g$, where $g = \gcd(p-1, q-1)$).  So, we need to find $\varphi(N)$ for the given $N$.

+++

## How to compute $\varphi(N)$?

:::{admonition} Question
:class: important

How can we find $\varphi(N)$ from $N = pq$, i.e., how can we either compute $\varphi(N)$ directly or factor $N$?  How hard is it to solve either problem?
:::

We first note that the two questions are equivalent.  If we know how to factor $N = pq$ to find $p$ and $q$, then we can compute $\varphi(N)$ as $(p-1)(q-1)$ (using {prf:ref}`the formula <th-phi_comp-2>`).

But suppose we have a method to find $\varphi(N)$ without using the prime factorization of $N$, i.e., without the formula of {prf:ref}`th-phi_comp-2`.  What we get is just a number, but we know that $\varphi(N)=(p-1)(q-1) = pq - p - q + 1 = N - p - q + 1$.  So, we get $p+q = N - \varphi(N) + 1$, where we know all numbers on the right, so we know the result of $p+q$.  We also know the product $N =  pq$.  With those two in hand, we can find $p$ and $q$ themselves!

We have that
```{math}
(x - p)(x - q) = x^2 -(p+q)x + pq = x^2 - (N - \varphi(N) + 1)x + N.
```
Finding the two roots of this quadratic equation (e.g., by using the [quadratic formula](https://en.wikipedia.org/wiki/Quadratic_formula)), we find $p$ and $q$.

Therefore, the two problems are *equivalent*: if we know how to factor $N=pq$, we know how to compute $\varphi(N)$ and if we know how to compute $\varphi(N)$ (for $N=pq$), then we know how to factor $N$.

### Example

Suppose we have $N = 28{,}651{,}547$, a number we know is a product of two primes, say $N = pq$, and somehow we also know that $\varphi(N) = 28{,}640{,}496$.  Let's find $p$ and $q$ as described above.  Make a polynomial
```{math}
x^2 - (N - \varphi(N) + 1)x + N = x^2 - (28{,}651{,}547 - 28{,}640{,}496 + 1 )x + 28{,}651{,}547 = x^2 - 11{,}052 x +  28{,}651{,}547= 0.
```

```{code-cell} ipython3
solve(x^2 - 11052*x + 28651547 == 0, x)
```

The two solutions, $4{,}153$ and $6{,}899$ are $p$ and $q$!

```{code-cell} ipython3
is_prime(4153) and is_prime(6899) and 4153 * 6899 == 28651547
```

(sec-rsa)=
## The RSA Cryptosystem

In 1977 [Ron Rivest](https://en.wikipedia.org/wiki/Ron_Rivest), [Adi Shamir](https://en.wikipedia.org/wiki/Adi_Shamir), and [Leonard Adleman](https://en.wikipedia.org/wiki/Leonard_Adleman) published the public-key cryptosystem that became known as the [RSA Cryptosystem](https://en.wikipedia.org/wiki/RSA_cryptosystem).  It was the first publicly available public-key cryptosystem (earlier than ElGamal's), although, according to Wikipedia:

> An equivalent system was developed secretly in 1973 at Government Communications Headquarters (GCHQ), the British signals intelligence agency, by the English mathematician Clifford Cocks. That system was declassified in 1997.

While the security of ElGamal's is based on the difficulty of computing discrete logs, RSA's security is based on the difficulty of taking $e$-th roots in $\mathbb{Z}/N\mathbb{Z}$, where $N$ is a product of two very large primes, i.e., it's based on how hard it is to factor $N$.

**The RSA Cryptosystem:** In order for Bob (or anyone else) to send encrypted messages to Alice:

1) **Set up:**
    1) Alice chooses two large primes $p$ and $q$, to be *kept secret*, and computes $N = pq$.
    2) Alice chooses an *encryption exponent* $e$ between $2$ and $(p-1)(q-1) - 1$, with $\gcd(e, (p-1)(q-1)) = 1$.
    3) Alice uses the Extended Euclidean Algorithm to compute an inverse $d$ of $e$ modulo $(p-1)(q-1)$, i.e., she finds $d$ such that $de \equiv 1 \pmod{(p-1)(q-1)}$.  This $d$ is the *decryption exponent* and is kept secret.
    4) Alice *publishes* $N$ and $e$.
2) **Encryption:** To send a message $m$ (a number in $\{2, 3, \ldots, N-1\}$) to Alice, Bob computes $c=m^e$ in $\mathbb{Z}/N\mathbb{Z}$, and sends $c$ to Alice.
3) **Decryption:**  Alice decodes the encrypted message $c$ by computing $c^d$ in $\mathbb{Z}/N\mathbb{Z}$.

Note that we know that the decryption works, since $de \equiv 1 \pmod{(p-1)(q-1)}$ implies that
```{math}
c^d = \left( m^e \right) ^d = m^{de} = m \quad \text{(in $\mathbb{Z}/N\mathbb{Z}$),}
```
by {prf:ref}`pr-root` (which holds for *all* $m$, not only units).


:::{warning}

As we will see in a [later chapter](#ch-factorization), it is crucial to choose the primes $p$ and $q$ such that both $p-1$ and $q-1$ have large prime factors!
:::

The current recommendation is that each of these primes has at least $1024$ bits, meaning that each is at least $2^{1023}$, making $N$ a $2048$-bit integer.  For extra security, sometimes it is recommended to double the number of bits, with each prime being greater than or equal to $2^{2047}$.

:::{note}

1) Unlike ElGamal's cryptosystem, one cannot use someone else's setup, as $p$ and $q$ must be kept secret.
2) Encrypting and decrypting are done by computing powers in $\mathbb{Z}/N\mathbb{Z}$, so [Fast Powering](#fast_powering) comes in handy!
3) It is important to have fast encryption, so using a small $e$ helps.  Of course we cannot use $e=1$ and $2$ is not relatively prime to $(p-1)(q-1)$, so it is also out.  So, one could use $e=3$, if it is relatively prime to $(p-1)(q-1)$.  This *seems* to be safe, but there are some concerns.  An option is to use $e = 2^{16} + 1$ (a prime!), if it is relatively prime to $(p-1)(q-1)$, as computing $m^e$ then takes only $17$ products ($16$ squarings and one multiplication)!
4) One should be careful once $d$ is found, that it is not too small.  We need $d > \sqrt[4]{N}$.  If that is not the case, one should choose another $e$ or $p$ and $q$.
5) Although we only know how to compute roots in $\mathbb{Z}/N\mathbb{Z}$ if we know how to factor $N$, it is possible that there might be a yet unknown, novel way without it.  Therefore, strictly speaking, the security of the RSA relies on the difficulty of computing roots in $\mathbb{Z}/N\mathbb{Z}$ (quickly enough), and not (necessarily) on the difficulty of factoring $N$.
:::


:::{admonition} Homework
:class: note

In your [homework](#sec-hw6) you will write functions to generate keys, and to encrypt and decrypt messages with the RSA cryptosystem.
:::

:::{note}

The RSA is still currently used, but has been mostly superseded by [elliptic curve cryptography](#sec-ec_crypto), which we will discuss later.
:::

+++

## Example

+++

Let's illustrate the process with an example.  Let's say Alice takes $p=7853847607$ and $q=3654374677$, and so $N = pq = 28700901812037847939$.

```{code-cell} ipython3
p, q = 7853847607, 3654374677
N = p * q
N
```

Let's check that $p$ and $q$ are indeed prime:

```{code-cell} ipython3
is_prime(p) and is_prime(q)
```

Now, Alice can compute $\varphi(N)$:

```{code-cell} ipython3
phiN = (p - 1) * (q - 1)
phiN
```

Then, Alice takes the encryption exponent $e = 2^{16} + 1$.  But we need to make sure it is relatively prime to $\varphi(N)$:

```{code-cell} ipython3
e = 2^16 + 1
gcd(e, phiN)
```

It is, so we can use this $e$.  Now, Alice computes the decryption exponent:

```{code-cell} ipython3
d = ZZ(Mod(e, phiN)^(-1))
d
```

Alternatively, she could also use:

```{code-cell} ipython3
g = gcd(p - 1, q - 1)
d = ZZ(Mod(e, phiN // g)^(-1))
d
```

Alice then publishes $N$ and $e$, keeping $p$, $q$, and $d$ secret.

Now Bob wants to send a message to Alice, say:

```{code-cell} ipython3
m = Mod(1001001, N)
```

He then computes $m^e$ and sends it to Alice:

```{code-cell} ipython3
encrypted_message = m^e
encrypted_message
```

Now Alice can recover the original message by raising the encrypted message to the power $d$:

```{code-cell} ipython3
encrypted_message^d
```

Success!

+++

## Implementation and Security Issues

### Quantum Computers

As [observed earlier](#sec:quantum_comp), the RSA is not [quantum-safe](https://en.wikipedia.org/wiki/Post-quantum_cryptography), since quantum computers, using [Shor's algorithm](https://en.wikipedia.org/wiki/Shor%27s_algorithm), can quickly factor very large numbers (*much* more efficiently than our current computers).

+++

### "Guessing"

RSA is deterministic, meaning that every time a message $m$ is sent, it results in the same encrypted message.  So, if Eve intercepts an encrypted message $m'$, and if she has a guess as to what the original message said, she can test it: she can encrypt her guess, and if it matches $m'$, then she knows her guess was correct.

In practice this sort of vulnerability is addressed by adding some "padding", i.e., by adding some random bits to the message to be encrypted.  See [optimal asymmetric encryption padding (OAEP)](https://en.wikipedia.org/wiki/Optimal_asymmetric_encryption_padding) for a common way of addressing this issue.

+++

### Oracle

Suppose that Eve contacts Alice and asks her to verify that Alice is really "Alice", i.e., the party that can decode messages encrypted with the public key $(N, e)$.  She may say that she will send some random message and ask Alice to decrypt it and send back the original message to Eve, so that Eve can see that Alice can indeed decode it.

Alice, in this case, would be called an *oracle*.

Alice might think that this would be OK.  If she sees that the message is not random (say, maybe it looks like some message that Bob would send her, or a credit card number, or social security number, etc.) or suspicious, she can just not send the decrypted message back to Eve.

But imagine that Eve intercepts some encrypted message $c = m^e \in \mathbb{Z}/N\mathbb{Z}$, using RSA with encrypting exponent $e$, from Bob to Alice.  Eve can make it look random by choosing an element $k \in (\mathbb{Z}/N\mathbb{Z})^{\times}$ different from $1$, and sending $c' = k^e c$, where $e$ is the public encrypting exponent.  She can then send it to Alice to verify she can decrypt it.  When she does, she computes
```{math}
(c')^d = (k^e c)^d = (k^e m^e)^d = (km)^{ed} = km.
```
To Alice, this will look random (since it is $km$, and not $m$) and she might feel confident that she can send $km$ back to Eve, proving she can decrypt messages encoded with the public method.

But, when Eve receives $km$, she can multiply it by $k^{-1}$ (the inverse in $\mathbb{Z}/N\mathbb{Z}$) and obtain $m$ back: $k^{-1} \cdot (km) = (k^{-1}k) \cdot m = 1 \cdot m = m$.  Then, Eve is capable of reading Bob's secret message $m$, without really computing an $e$-th root in $\mathbb{Z}/N\mathbb{Z}$.

This makes it clear that *Alice should never decrypt arbitrary messages for anyone*!

+++

### Multiple Encrypting Exponents

Suppose that Alice publishes two different encrypting exponents, say $e_1$ and $e_2$, for the same modulus $N$.  If somehow Eve can read the *same message from Bob*, say $c_1 = m^{e_1}$ and $c_2 = m^{e_2}$ (in $\mathbb{Z}/N\mathbb{Z}$), using the different exponents and $\gcd(e_1, e_2) = 1$, then Eve can recover $m$: using the Extended Euclidean Algorithm, Eve finds integers $u$ and $v$ such that
```{math}
ue_1 + ve_2 = 1.
```
Then, she simply computes:
```{math}
c_1^u \cdot c_2^v = (m^{e_1})^u \cdot (m^{e_2})^v = m^{ue_1} \cdot m^{ve_2} = m^{ue_1 + ve_2} = m^1 = m,
```
recovering the secret message $m$.  (Note that one of $u$ and $v$ is negative, but that is not a problem, since $c_1$ and $c_2$ are units.)  This is known as the *common modulus attack*.

This situation is not too far-fetched: imagine that Alice is an online retailer and Bob had to send his credit card number twice, for different transactions, and Alice had to change the encryption scheme for some reason (e.g., security concerns with the former encrypting exponent) in between transactions.

The bottom line is that if Alice needs to change the encryption method, *she should change the modulus $N$, and not only the encrypting/decoding exponents*.
